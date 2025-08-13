import { SiteLayout } from "@/components/site-layout"

export default function PrivacyPage() {
  return (
    <SiteLayout>
      <div className="min-h-screen bg-black text-white py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-white mb-4">Privacy Policy</h1>
            <p className="text-gray-400">Please read this privacy policy carefully before using our services.</p>
          </div>

          <div className="space-y-8">
            {/* Definition Section */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  1
                </span>
                Definition
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  When we refer to "we," "us," or "our," we mean Zaminer. When we refer to "you" or "your," we mean the
                  person or entity that is accessing or using our services.
                </p>
                <p>
                  This Privacy Policy describes how Zaminer collects, uses, and shares information about you when you
                  use our website, mobile applications, and other online products and services.
                </p>
                <p>
                  By using our services, you agree to the collection and use of information in accordance with this
                  policy. Unless otherwise defined in this Privacy Policy, terms used have the same meanings as in our
                  Terms and Conditions.
                </p>
              </div>
            </section>

            {/* Personal Data Section */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  2
                </span>
                Personal Data
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  We collect several different types of information for various purposes to provide and improve our
                  service to you:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Email address</li>
                  <li>First name and last name</li>
                  <li>Phone number</li>
                  <li>Address, State, Province, ZIP/Postal code, City</li>
                  <li>Cookies and Usage Data</li>
                </ul>
              </div>
            </section>

            {/* Usage Data Section */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  3
                </span>
                Usage Data
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  We may also collect information on how the Service is accessed and used ("Usage Data"). This Usage
                  Data may include information such as your computer's Internet Protocol address (e.g. IP address),
                  browser type, browser version, the pages of our Service that you visit, the time and date of your
                  visit, the time spent on those pages, unique device identifiers and other diagnostic data.
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Your device's Internet Protocol address (IP address)</li>
                  <li>Browser type and version</li>
                  <li>Pages you visit on our service</li>
                  <li>Time and date of your visit</li>
                  <li>Time spent on pages</li>
                  <li>Unique device identifiers</li>
                  <li>Other diagnostic data</li>
                </ul>
              </div>
            </section>

            {/* Cookies Section */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  4
                </span>
                Cookies and Other Tracking Technologies
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  We use cookies and similar tracking technologies to track the activity on our Service and hold certain
                  information. Cookies are files with small amount of data which may include an anonymous unique
                  identifier.
                </p>
                <p>
                  You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
                  However, if you do not accept cookies, you may not be able to use some portions of our Service.
                </p>
                <p>Examples of Cookies we use:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>
                    <strong>Session Cookies:</strong> We use Session Cookies to operate our Service
                  </li>
                  <li>
                    <strong>Preference Cookies:</strong> We use Preference Cookies to remember your preferences and
                    various settings
                  </li>
                  <li>
                    <strong>Security Cookies:</strong> We use Security Cookies for security purposes
                  </li>
                  <li>
                    <strong>Advertising Cookies:</strong> Advertising Cookies are used to serve you with advertisements
                    that may be relevant to you and your interests
                  </li>
                </ul>
              </div>
            </section>

            {/* Google Analytics Section */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  5
                </span>
                Use of Google Analytics and Similar Third-party Services
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  We may use third-party Service Providers to monitor and analyze the use of our Service. Google
                  Analytics is a web analytics service offered by Google that tracks and reports website traffic.
                </p>
                <p>
                  Google may use the data collected to contextualize and personalize the ads of its own advertising
                  network. You can opt-out of having made your activity on the Service available to Google Analytics by
                  installing the Google Analytics opt-out browser add-on.
                </p>
              </div>
            </section>

            {/* Information Collection Section */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  6
                </span>
                Why We Collect Information
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>Zaminer uses the collected data for various purposes:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>To provide and maintain our Service</li>
                  <li>To notify you about changes to our Service</li>
                  <li>To allow you to participate in interactive features of our Service when you choose to do so</li>
                  <li>To provide customer support</li>
                  <li>To gather analysis or valuable information so that we can improve our Service</li>
                  <li>To monitor the usage of our Service</li>
                  <li>To detect, prevent and address technical issues</li>
                  <li>
                    To provide you with news, special offers and general information about other goods, services and
                    events
                  </li>
                </ul>
              </div>
            </section>

            {/* Data Retention Section */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  7
                </span>
                How Long Do We Retain Information
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  Zaminer will retain your Personal Data only for as long as is necessary for the purposes set out in
                  this Privacy Policy. We will retain and use your Personal Data to the extent necessary to comply with
                  our legal obligations, resolve disputes, and enforce our legal agreements and policies.
                </p>
              </div>
            </section>

            {/* Consent Section */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  8
                </span>
                Your Consent
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  By using our website, you hereby consent to our Privacy Policy and agree to its Terms and Conditions.
                  If you do not agree to this policy, please do not use our Site. Your continued use of the Site
                  following the posting of changes to this policy will be deemed your acceptance of those changes.
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>You consent to our collection and use of your personal information</li>
                  <li>You consent to our use of cookies and tracking technologies</li>
                  <li>You consent to our sharing of information with third parties as described in this policy</li>
                  <li>You consent to our retention of your information as described in this policy</li>
                </ul>
              </div>
            </section>

            {/* Information Disclosure Section */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  9
                </span>
                Information Disclosure
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  Zaminer may disclose your Personal Data in the good faith belief that such action is necessary to:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>To comply with a legal obligation</li>
                  <li>To protect and defend the rights or property of Zaminer</li>
                  <li>To prevent or investigate possible wrongdoing in connection with the Service</li>
                  <li>To protect the personal safety of users of the Service or the public</li>
                  <li>To protect against legal liability</li>
                </ul>
              </div>
            </section>

            {/* Information Sharing Section */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  10
                </span>
                Who We Share Information With
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  We may share your information with third parties in certain circumstances. We do not sell, trade, or
                  otherwise transfer your personal information to outside parties except as described in this policy.
                </p>
              </div>
            </section>

            {/* Security Section */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  11
                </span>
                Security of Personal Data
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  The security of your Personal Data is important to us, but remember that no method of transmission
                  over the Internet, or method of electronic storage is 100% secure. While we strive to use commercially
                  acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>We use SSL encryption to protect sensitive information</li>
                  <li>We regularly monitor our systems for possible vulnerabilities and attacks</li>
                  <li>
                    We restrict access to your personal information to employees who need to know that information
                  </li>
                  <li>
                    We train our employees about the importance of confidentiality and maintaining the privacy and
                    security of your information
                  </li>
                </ul>
              </div>
            </section>

            {/* Transfer Section */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  12
                </span>
                Transfer of Business or Assets
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  In the event that Zaminer is involved in a merger, acquisition or asset sale, your Personal Data may
                  be transferred. We will provide notice before your Personal Data is transferred and becomes subject to
                  a different Privacy Policy.
                </p>
              </div>
            </section>

            {/* Modification Section */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  13
                </span>
                Modification
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  We may update our Privacy Policy from time to time. We will notify you of any changes by posting the
                  new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any
                  changes.
                </p>
              </div>
            </section>

            {/* Data Update Section */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  14
                </span>
                Change or Update Your Data
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  You may change or update your personal information at any time by logging into your account and
                  accessing your account settings. You may also contact us to request access to, correct, or delete any
                  personal information that you have provided to us.
                </p>
              </div>
            </section>

            {/* Privacy Inquiries Section */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  15
                </span>
                Privacy Related Inquiries
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  If you have any questions about this Privacy Policy, please contact us at ceo@zaminer.com or through
                  our contact form on the website.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </SiteLayout>
  )
}
