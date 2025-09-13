import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Terms and Conditions - YT Transcript",
  description: "Terms and conditions for using YT Transcript service",
};

export default function TermsPage() {
  return (
    <>
      <Header />
      
      <main className="flex-1 px-4 py-12">
        <div className="container mx-auto max-w-4xl">
          <div className="prose max-w-none">
            <h1 className="text-4xl font-bold text-foreground mb-8">Terms and Conditions</h1>
            
            <div className="space-y-6 text-muted-foreground">
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">1. Agreement to Terms</h2>
                <p>
                  By accessing and using YT Transcript, you accept and agree to be bound by the terms 
                  and provision of this agreement. If you do not agree to abide by the above, please 
                  do not use this service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">2. Use License</h2>
                <p>
                  Permission is granted to temporarily download one copy of YT Transcript's materials 
                  for personal, non-commercial transitory viewing only. This is the grant of a license, 
                  not a transfer of title.
                </p>
                <p>Under this license you may not:</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>modify or copy the materials</li>
                  <li>use the materials for any commercial purpose</li>
                  <li>attempt to decompile or reverse engineer any software</li>
                  <li>remove any copyright or other proprietary notations</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">3. Disclaimer</h2>
                <p>
                  The materials on YT Transcript are provided on an 'as is' basis. YT Transcript makes 
                  no warranties, expressed or implied, and hereby disclaims and negates all other warranties 
                  including without limitation, implied warranties or conditions of merchantability, fitness 
                  for a particular purpose, or non-infringement of intellectual property or other violation 
                  of rights.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">4. Limitations</h2>
                <p>
                  In no event shall YT Transcript or its suppliers be liable for any damages (including, 
                  without limitation, damages for loss of data or profit, or due to business interruption) 
                  arising out of the use or inability to use YT Transcript, even if YT Transcript or its 
                  authorized representative has been notified orally or in writing of the possibility of 
                  such damage.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">5. Accuracy of Materials</h2>
                <p>
                  The materials appearing on YT Transcript could include technical, typographical, or 
                  photographic errors. YT Transcript does not warrant that any of the materials on its 
                  website are accurate, complete, or current. YT Transcript may make changes to the 
                  materials contained on its website at any time without notice.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">6. Links</h2>
                <p>
                  YT Transcript has not reviewed all of the sites linked to our website and is not 
                  responsible for the contents of any such linked site. The inclusion of any link does 
                  not imply endorsement by YT Transcript of the site. Use of any such linked website 
                  is at the user's own risk.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">7. Modifications</h2>
                <p>
                  YT Transcript may revise these terms of service for its website at any time without 
                  notice. By using this website, you are agreeing to be bound by the then current version 
                  of these terms of service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">8. Governing Law</h2>
                <p>
                  These terms and conditions are governed by and construed in accordance with the laws 
                  and you irrevocably submit to the exclusive jurisdiction of the courts in that state 
                  or location.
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