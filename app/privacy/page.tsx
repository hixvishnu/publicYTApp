import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Privacy Policy - YT Transcript",
  description: "Privacy policy for YT Transcript service",
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      
      <main className="flex-1 px-4 py-12">
        <div className="container mx-auto max-w-4xl">
          <div className="prose max-w-none">
            <h1 className="text-4xl font-bold text-foreground mb-8">Privacy Policy</h1>
            
            <div className="space-y-6 text-muted-foreground">
              <p>
                Your privacy is important to us. This Privacy Policy explains how YT Transcript collects, 
                uses, and protects your information when you use our service.
              </p>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">1. Information We Collect</h2>
                <h3 className="text-xl font-medium text-foreground mb-2">Information You Provide</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>YouTube URLs that you submit for transcript extraction</li>
                  <li>Contact information when you contact us through our contact form</li>
                </ul>
                
                <h3 className="text-xl font-medium text-foreground mb-2 mt-4">Automatically Collected Information</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>IP address and browser information</li>
                  <li>Usage data and analytics</li>
                  <li>Cookies and similar technologies</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">2. How We Use Your Information</h2>
                <p>We use the information we collect to:</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Provide and maintain our transcript extraction service</li>
                  <li>Process YouTube URLs and deliver transcripts</li>
                  <li>Improve our service and user experience</li>
                  <li>Respond to your inquiries and provide customer support</li>
                  <li>Monitor and analyze usage trends</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">3. Information Sharing</h2>
                <p>
                  We do not sell, trade, or otherwise transfer your personal information to third parties. 
                  This does not include trusted third parties who assist us in operating our website, 
                  conducting our business, or servicing you, so long as those parties agree to keep 
                  this information confidential.
                </p>
                <p>We may release your information when we believe release is appropriate to:</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Comply with the law</li>
                  <li>Enforce our site policies</li>
                  <li>Protect ours or others' rights, property, or safety</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">4. Data Storage and Security</h2>
                <p>
                  We implement appropriate data collection, storage, and processing practices and security 
                  measures to protect against unauthorized access, alteration, disclosure, or destruction 
                  of your personal information and data stored on our service.
                </p>
                <p>
                  YouTube URLs and extracted transcripts are processed temporarily and are not permanently 
                  stored on our servers beyond the time necessary to provide the service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">5. Cookies</h2>
                <p>
                  Our website may use cookies to enhance user experience. Users may choose to set their 
                  web browser to refuse cookies, or to alert you when cookies are being sent. If they 
                  do so, note that some parts of the site may not function properly.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">6. Third-Party Services</h2>
                <p>
                  Our service interacts with YouTube's platform to extract transcript data. Please refer 
                  to YouTube's Privacy Policy for information about how they handle data. We are not 
                  responsible for the privacy practices of third-party services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">7. Your Rights</h2>
                <p>You have the right to:</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Request access to your personal information</li>
                  <li>Request correction of inaccurate data</li>
                  <li>Request deletion of your personal information</li>
                  <li>Object to processing of your personal information</li>
                  <li>Request restriction of processing</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">8. Children's Privacy</h2>
                <p>
                  Our service is not directed to children under 13. We do not knowingly collect personal 
                  information from children under 13. If we discover that a child under 13 has provided 
                  us with personal information, we will delete such information from our files.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">9. Changes to This Privacy Policy</h2>
                <p>
                  We may update our Privacy Policy from time to time. We will notify you of any changes 
                  by posting the new Privacy Policy on this page and updating the "Last updated" date.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">10. Contact Us</h2>
                <p>
                  If you have any questions about this Privacy Policy, please contact us through our 
                  contact page.
                </p>
              </section>
            </div>

            <div className="mt-12 pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Last updated: January 1, 2025
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}