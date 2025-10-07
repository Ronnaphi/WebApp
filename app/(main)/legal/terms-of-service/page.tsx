export default function TermsOfServicePage() {
  return (
    <div className="container mx-auto py-16 prose dark:prose-invert">
      <h1>Terms of Service</h1>
      <p><em>Last Updated: {new Date().toLocaleDateString()}</em></p>

      <h2>1. Agreement to Terms</h2>
      <p>
        By accessing our website, you agree to be bound by these Terms of Service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
      </p>

      <h2>2. Use License</h2>
      <p>
        Permission is granted to temporarily download one copy of the materials (information or software) on Poomrapee Security Guard Co., Ltd.'s website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
        <ul>
          <li>modify or copy the materials;</li>
          <li>use the materials for any commercial purpose, or for any public display (commercial or non-commercial);</li>
          <li>attempt to decompile or reverse engineer any software contained on our website;</li>
          <li>remove any copyright or other proprietary notations from the materials; or</li>
          <li>transfer the materials to another person or "mirror" the materials on any other server.</li>
        </ul>
        This license shall automatically terminate if you violate any of these restrictions and may be terminated by us at any time.
      </p>

      <h2>3. Disclaimer</h2>
      <p>
        The materials on our website are provided on an 'as is' basis. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
      </p>

      <h2>4. Limitations</h2>
      <p>
        In no event shall Poomrapee Security Guard Co., Ltd. or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on our website, even if we or an authorized representative has been notified orally or in writing of the possibility of such damage.
      </p>

      <h2>5. Governing Law</h2>
      <p>
        These terms and conditions are governed by and construed in accordance with the laws of Thailand and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.
      </p>

      <h2>6. Changes to These Terms</h2>
      <p>
        We may revise these Terms of Service for our website at any time without notice. By using this website you are agreeing to be bound by the then current version of these Terms of Service.
      </p>
    </div>
  );
}