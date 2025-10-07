import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { z } from 'zod';
import rateLimit from '@/lib/rate-limiter';
import { verifyCaptcha } from '@/lib/captcha-verify';

const limiter = rateLimit({
  interval: 60 * 1000, // 60 seconds
  uniqueTokenPerInterval: 500, // Max 500 unique IPs
});

const contactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  phone: z.string().min(10, { message: 'Phone number must be at least 10 digits.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
  captchaToken: z.string().min(1, { message: 'CAPTCHA verification failed.' }),
});

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for') ?? '127.0.0.1';

  try {
    await limiter.check(5, ip); // 5 requests per minute

    const body = await request.json();
    const validatedData = contactSchema.parse(body);

    const isCaptchaValid = await verifyCaptcha(validatedData.captchaToken);
    if (!isCaptchaValid) {
      return NextResponse.json({ message: 'CAPTCHA verification failed. Please try again.' }, { status: 400 });
    }

    const lead = await prisma.lead.create({
      data: {
        name: validatedData.name,
        email: validatedData.email,
        phone: validatedData.phone,
        message: validatedData.message,
        source: 'contact-form',
        ip,
      },
    });

    return NextResponse.json({ message: 'Your message has been sent successfully!', leadId: lead.id }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: 'Validation failed', errors: error.errors }, { status: 400 });
    }

    // This will be caught by the limiter.check() promise rejection
    if (error === 'Rate limit exceeded') {
        return NextResponse.json({ message: 'Too many requests. Please try again later.' }, { status: 429 });
    }

    console.error('CONTACT_FORM_ERROR', error);
    return NextResponse.json({ message: 'An unexpected error occurred. Please try again later.' }, { status: 500 });
  }
}