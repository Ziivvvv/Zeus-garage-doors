/**
 * pages/PrivacyPage.tsx — Zeus Garage Doors
 * Standard privacy policy for a WA local service business
 */

import PageHero from "@/components/PageHero";
import SEOHead from "../components/SEOHead";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 14, filter: "blur(4px)" },
  visible: {
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

export default function PrivacyPage() {
  return (
    <>
      <SEOHead
        title="Privacy Policy | Zeus Garage Doors"
        description="Read the privacy policy for Zeus Garage Doors. Learn how we collect, use, and protect your personal information."
        canonical="/privacy"
        pageType="about"
        noIndex={true}
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Privacy Policy", url: "/privacy" },
        ]}
      />

      <main id="main-content">
      <PageHero
        title="Privacy Policy"
        lead="Last updated: March 22, 2026"
      />

      <section className="bg-offwhite py-14 lg:py-20">
        <motion.div
          initial={false}
          animate="visible"
          variants={fadeUp}
          className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="card px-6 py-8 sm:px-10 sm:py-10 space-y-8 text-slate-600 leading-relaxed [&_h2]:text-navy [&_h2]:font-bold [&_h2]:text-xl [&_h2]:mb-3 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_a]:decoration-gold [&_a]:decoration-2 [&_a]:underline-offset-4">
            <div>
              <h2>1. Information We Collect</h2>
              <p>
                When you contact Zeus Garage Doors ("we," "us," or "our") via our website, phone, or email, we may collect the following personal information: your name, phone number, email address, home or service address, and details about your garage door repair needs. We do not collect sensitive financial information through our website.
              </p>
            </div>

            <div>
              <h2>2. How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>Respond to your service inquiries and provide estimates</li>
                <li>Schedule and perform garage door repair services</li>
                <li>Communicate with you about your service appointment</li>
                <li>Improve our website and customer experience</li>
                <li>Comply with applicable Washington State laws and regulations</li>
              </ul>
            </div>

            <div>
              <h2>3. Information Sharing</h2>
              <p>
                We do not sell, trade, or rent your personal information to third parties. We may share your information only with trusted service providers who assist us in operating our business (such as scheduling software or payment processors), and only to the extent necessary to provide our services to you.
              </p>
            </div>

            <div>
              <h2>4. Data Security</h2>
              <p>
                We implement reasonable administrative, technical, and physical safeguards to protect your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
              </p>
            </div>

            <div>
              <h2>5. Cookies and Analytics</h2>
              <p>
                Our website may use cookies and similar tracking technologies to improve your browsing experience and analyze site traffic. You can control cookie preferences through your browser settings. We may use third-party analytics services (such as Google Analytics) that collect anonymized usage data.
              </p>
            </div>

            <div>
              <h2>6. Your Rights</h2>
              <p>
                Under Washington State law, you have the right to request access to, correction of, or deletion of your personal information. To exercise these rights, please contact us at{" "}
                <a href="mailto:info@zeusgaragedoorswa.com">
                  info@zeusgaragedoorswa.com
                </a>.
              </p>
            </div>

            <div>
              <h2>7. Children's Privacy</h2>
              <p>
                Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children.
              </p>
            </div>

            <div>
              <h2>8. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated "Last updated" date. Your continued use of our website after changes are posted constitutes your acceptance of the revised policy.
              </p>
            </div>

            <div>
              <h2>9. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us:
              </p>
              <ul className="list-none mt-2 space-y-1">
                <li><strong className="text-navy">Email:</strong>{" "}
                  <a href="mailto:info@zeusgaragedoorswa.com">
                    info@zeusgaragedoorswa.com
                  </a>
                </li>
                <li><strong className="text-navy">Phone:</strong> 425-448-6443</li>
                <li><strong className="text-navy">Service Area:</strong> King & Snohomish Counties, Washington</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </section>
      </main>
    </>
  );
}
