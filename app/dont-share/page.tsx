import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Don't Share My Personal Info - YT Transcript",
  description: "Information about personal data sharing policies",
};

export default function DontSharePage() {
  return (
    <>
      <Header />
      
      <main className="flex-1 px-4 py-12">
        <div className="container mx-auto max-w-4xl">
          <div className="prose max-w-none">
            <h1 className="text-4xl font-bold text-foreground mb-8">Don't Share My Personal Info</h1>
            
            <div className="space-y-6 text-muted-foreground">
              <p>
                We respect your privacy and are committed to protecting your personal information. 
                This page outlines our commitment to not sharing your personal data with third parties 
                without your explicit consent.
              </p>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Our Privacy Commitment</h2>
                <p>
                  YT Transcript is built with privacy in mind. We do not sell, rent, or share your 
                  personal information with third parties for marketing purposes or any other commercial 
                  use without your explicit consent.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">What We Don't Share</h2>
                <ul className="list-disc list-inside space-y-2">
                  <li>Your IP address or browsing behavior</li>
                  <li>YouTube URLs you submit for transcript extraction</li>
                  <li>Contact information from our contact form</li>
                  <li>Usage patterns or analytics data</li>
                  <li>Any personal identifiers or metadata</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">When We Might Share Information</h2>
                <p>We only share information in the following limited circumstances:</p>
                <ul className="list-disc list-inside mt-2 space-y-2">
                  <li>When required by law or legal process</li>
                  <li>To protect the rights and safety of our users</li>
                  <li>With your explicit consent for a specific purpose</li>
                  <li>In anonymized, aggregated form that cannot identify individuals</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Data Minimization</h2>
                <p>
                  We follow the principle of data minimization, collecting only the information 
                  necessary to provide our transcript extraction service. We don't collect unnecessary 
                  personal information, and we don't store data longer than needed.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Third-Party Services</h2>
                <p>
                  While our service interacts with YouTube to extract transcript data, we do not 
                  share your personal information with YouTube beyond what is necessary to process 
                  your transcript request. Your YouTube URL is processed temporarily and is not 
                  stored permanently.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Your Rights</h2>
                <p>You have the right to:</p>
                <ul className="list-disc list-inside mt-2 space-y-2">
                  <li>Know what personal information we collect about you</li>
                  <li>Request deletion of your personal information</li>
                  <li>Opt out of any data sharing (though we don't share by default)</li>
                  <li>Request a copy of any personal data we have about you</li>
                  <li>Correct any inaccurate personal information</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Marketing and Advertising</h2>
                <p>
                  We do not use your personal information for marketing purposes, nor do we share 
                  it with advertising partners. We do not track you across other websites or 
                  create advertising profiles based on your usage of our service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Changes to This Policy</h2>
                <p>
                  If we ever change our approach to data sharing, we will update this page and 
                  our privacy policy. We will never retroactively change our data sharing practices 
                  for information already collected without your consent.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Contact Us</h2>
                <p>
                  If you have concerns about data sharing or want to exercise your privacy rights, 
                  please contact us through our contact page. We take all privacy concerns seriously 
                  and will respond promptly to your requests.
                </p>
              </section>

              <div className="bg-primary/10 border border-primary/20 rounded-lg p-6 mt-8">
                <h3 className="text-lg font-semibold text-foreground mb-2">Bottom Line</h3>
                <p className="text-foreground">
                  Your privacy is important to us. We don't share your personal information with 
                  third parties for commercial purposes, period. Our business model is based on 
                  providing a useful, free service—not on selling your data.
                </p>
              </div>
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