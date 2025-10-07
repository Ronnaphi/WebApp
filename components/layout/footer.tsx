import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-100 dark:bg-gray-900 border-t">
      <div className="container mx-auto p-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-bold text-lg mb-2">POOMRAPEE SECURITY</h3>
          <p className="text-sm text-muted-foreground">
            Your trusted partner in security solutions.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:underline">About Us</Link></li>
            <li><Link href="/services" className="hover:underline">Services</Link></li>
            <li><Link href="/careers" className="hover:underline">Careers</Link></li>
            <li><Link href="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Legal</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/legal/privacy-policy" className="hover:underline">Privacy Policy</Link></li>
            <li><Link href="/legal/terms-of-service" className="hover:underline">Terms of Service</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Contact Us</h4>
          <address className="not-italic text-sm text-muted-foreground">
            <p>123 Security Lane,</p>
            <p>Bangkok, 10110, Thailand</p>
            <p>Phone: (123) 456-7890</p>
          </address>
        </div>
      </div>
      <div className="border-t">
        <div className="container mx-auto p-4 text-center text-sm text-muted-foreground">
          © {currentYear} Poomrapee Security Guard Co., Ltd. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;