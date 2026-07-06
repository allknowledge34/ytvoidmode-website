import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Read the YTVoidMode Privacy Policy. Learn how our 100% offline, privacy-first browser extension keeps your data completely secure on your device.',
  alternates: {
    canonical: '/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <section className="py-20">
      <div className="wrapper">
        <div className="max-w-[800px] mx-auto">
          <p className="text-gray-500 dark:text-gray-400 font-medium mb-2">
            Updated
            <span className="text-gray-800 ml-1 inline-block dark:text-white/90">
              July 4, 2026
            </span>
          </p>
          <h1 className="mb-12 text-4xl font-semibold text-gray-800 dark:text-white/90">
            Privacy Policy
          </h1>
          <div className="mb-6">
            <p className="text-gray-500 dark:text-gray-400 font-normal leading-6 mb-6">
              At YTVoidMode, we are committed to maintaining bulletproof privacy standards for our users. This Privacy Policy details how our browser extension processes data. Our core engineering principle is simple: your data belongs entirely to you.
            </p>
          </div>
          <div className="mb-6">
            <h2 className="mb-4 text-2xl dark:text-white/90 font-semibold text-gray-800">
              1. DATA COLLECTION & PROCESSING (100% ON-DEVICE)
            </h2>
            <p className="text-gray-500 font-normal dark:text-gray-400 leading-6 mb-4">
              YTVoidMode operates entirely as a serverless utility.
            </p>
            <p className="text-gray-500 font-normal dark:text-gray-400 leading-6">
              - Personally Identifiable Information (PII): We do NOT collect, harvest, store, or transmit your name, email address, physical address, or any personal details.
            </p><p>- Browsing History & Analytics: We do NOT track your browsing sessions, timestamps, or URLs. All domain evaluation logic happens strictly on runtime memory within your own browser instance.
            </p>
          </div>
          <div className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-800 dark:text-white/90">
              2. USE OF PERMISSIONS
            </h2>
            <ul className="list-disc list-inside space-y-4">
              <li className="text-gray-500 dark:text-gray-400 font-normal leading-6 mb-4">
                The extension requests specific permissions solely to perform its technical core functions:
              </li>
              <li className="text-gray-500 dark:text-gray-400 font-normal leading-6 mb-4">
                &apos;storage&apos;: Used exclusively to save your focus choices, dashboard settings, and your personalized website bypass whitelist locally on your machine.
              </li>
              <li className="text-gray-500 dark:text-gray-400 font-normal leading-6 mb-4">
                &apos;tabs&apos; &amp; &apos;webNavigation&apos;: Used strictly to inspect the active browser tab&apos;s URL in real-time when Focus Mode is enabled, allowing the extension to instantly redirect unallowed layouts to the native blocked page.
              </li>
            </ul>
          </div>
          <div className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-800 dark:text-white/90">
              3. THIRD-PARTY DISCLOSURE & DATA TRANSFERS
            </h2>
            <ul className="list-disc list-inside space-y-4">
              <li className="text-gray-500 dark:text-gray-400 font-normal leading-6 mb-4">
                We do not sell, trade, or transfer any data to third parties. There are no tracking scripts, analytics hooks, or external cloud database sync channels embedded within the product ecosystem.
              </li>
            </ul>
          </div>
          <div className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold dark:text-white/90 text-gray-800">
              4. FUTURE READY MONETIZATION & UPDATES
            </h2>
            <div className="space-y-4">
              <p className="text-gray-500 font-normal dark:text-gray-400 leading-6">
                YTVoidMode is designed to scale securely. Future updates may introduce optional premium subscriptions, custom cloud sync backups, or localized in-app purchases. Any such monetization framework will be implemented utilizing standard secure merchant gateways (like Stripe or native payment rails), and user data requirements will remain strictly confined to essential transactional processing, maintaining complete user opt-in control.
              </p>
            </div>
            <div className="mb-12">
              <h2 className="mb-4 text-2xl font-semibold dark:text-white/90 text-gray-800">
                5. CONTACT US
              </h2>
              <div className="space-y-4">
                <p className="text-gray-500 font-normal dark:text-gray-400 leading-6">
                  If you have any questions or feedback regarding this Privacy Policy, feel free to contact us at: sachinkumar851210@gmail.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
