import { verify } from 'hcaptcha';

const HCAPTCHA_SECRET = process.env.HCAPTCHA_SECRET_KEY;

export async function verifyCaptcha(token: string): Promise<boolean> {
  if (!HCAPTCHA_SECRET) {
    console.error('HCAPTCHA_SECRET_KEY is not set. CAPTCHA verification is disabled.');
    // In a development environment, you might want to bypass this.
    // For production, this should always be an error.
    if (process.env.NODE_ENV === 'production') {
        return false;
    }
    return true;
  }

  try {
    const { success } = await verify(HCAPTCHA_SECRET, token);
    return success;
  } catch (error) {
    console.error('Error verifying hCaptcha token:', error);
    return false;
  }
}