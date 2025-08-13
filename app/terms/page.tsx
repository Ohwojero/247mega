import { SiteLayout } from "@/components/site-layout"

export default function TermsPage() {
  return (
    <SiteLayout>
      <div className="min-h-screen bg-black text-white py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-white mb-4">Terms of Service</h1>
            <p className="text-gray-400">Please read these terms and conditions carefully before using our services.</p>
          </div>

          <div className="space-y-8">
            {/* Introduction */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <div className="space-y-4 text-gray-300">
                <p>This Agreement is concluded between you as a user and the Zaminer platform.</p>
                <p>
                  By using the services of the Zaminer platform, you agree to be bound by the website's Terms and
                  Conditions of Use. You agree that you are responsible for compliance with any applicable local laws.
                  If you do not agree to any of these terms, you are prohibited from accessing this website. The
                  material contained on this website is protected by copyright and trademark law.
                </p>
                <p>
                  If you do not agree to this Agreement, please stop using the services of the Zaminer platform
                  immediately.
                </p>
                <p>
                  By creating your account at Zaminer, you agree to the terms and conditions set forth in this Agreement
                  and are familiar with our Privacy Policy.
                </p>
                <p>If you have any related questions, you can always contact our support team.</p>
              </div>
            </section>

            {/* Terms Section */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  1
                </span>
                Terms
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  By accessing this website at https://zaminer.com/about, you agree to be bound by the website's Terms
                  and Conditions of Use. You agree that you are responsible for compliance with any applicable local
                  laws. If you do not agree to any of these terms, you are prohibited from accessing this website. The
                  material contained on this website is protected by copyright and trademark law.
                </p>
              </div>
            </section>

            {/* User Rights and Responsibilities */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  2
                </span>
                User's rights and responsibilities
              </h2>
              <div className="space-y-6 text-gray-300">
                <div>
                  <h3 className="text-lg font-semibold text-yellow-400 mb-2">
                    2-1. User's username, password and security
                  </h3>
                  <p>
                    (1) Users have the right to choose whether to become a registered user of Zaminer. If the user
                    chooses to become a registered user of Zaminer, the user needs to provide true, accurate, current
                    and complete information about themselves as prompted by the registration form, and is responsible
                    for updating the registration data in a timely manner to keep it true, accurate, current and
                    complete. If the user provides any information that is untrue, inaccurate, not current or
                    incomplete, or Zaminer has reasonable grounds to suspect that such information is untrue,
                    inaccurate, not current or incomplete, Zaminer has the right to suspend or terminate the user's
                    account and refuse any and all current or future use of the service (or any portion thereof).
                  </p>
                  <p>
                    (2) After successful registration, Zaminer will give each registered user a user account and
                    corresponding password, which are kept by the user; the user should be responsible for all
                    activities and events that occur under their registered account.
                  </p>
                  <p>
                    (3) If the user discovers that their account has been used illegally by others or there are security
                    vulnerabilities, they should immediately notify Zaminer. Due to hacking or the user's failure to
                    keep their account properly, resulting in the theft of the account and password, the user shall bear
                    the corresponding responsibility.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-yellow-400 mb-2">2-2. Privacy Protection</h3>
                  <p>
                    Zaminer promises Zaminer will not disclose the user's password and related personal information to
                    any third party without legal reasons or the user's prior permission.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-yellow-400 mb-2">2-3. User Rights</h3>
                  <p>Users have the right to participate in various online activities provided by Zaminer.</p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-yellow-400 mb-2">2-4. Additional Services</h3>
                  <p>
                    Users have the right to enjoy other various services of Zaminer in accordance with the provisions of
                    the Zaminer website.
                  </p>
                </div>
              </div>
            </section>

            {/* Restrictions */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  3
                </span>
                Restrictions
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  Some jurisdictions do not allow limitations on implied warranties or limitations of liability for
                  incidental damages, so these limitations may not apply to you and Zaminer or its suppliers may not be
                  liable to you for any damages.
                </p>
              </div>
            </section>

            {/* Revisions and Corrigenda */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  4
                </span>
                Revisions and Corrigenda
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  The materials appearing on Zaminer's website may include technical, typographical, or photographic
                  errors. Zaminer does not guarantee that any of the materials on this website are accurate, complete or
                  current. Zaminer may make changes to the materials on its website at any time. Zaminer does not commit
                  to update these materials.
                </p>
              </div>
            </section>

            {/* Links */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  5
                </span>
                Links
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  Zaminer has not reviewed all of the sites linked to our website and is not responsible for the
                  contents of any such linked site. The presence of any link does not imply endorsement by Zaminer of
                  the site. Use of any such linked website is at the user's own risk.
                </p>
              </div>
            </section>

            {/* Modifications */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  6
                </span>
                Modifications to the Website Terms of Use
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  Zaminer may revise these terms of use for its website at any time by using this website you agree to
                  be bound by the then current version of these Terms and Conditions of Use.
                </p>
              </div>
            </section>

            {/* Privacy */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  7
                </span>
                Your privacy
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>Please read our privacy policy.</p>
              </div>
            </section>

            {/* Applicable Law */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  8
                </span>
                Applicable law
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>Any claim relating to Zaminer website shall be governed by the laws of the provisions.</p>
              </div>
            </section>

            {/* License */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  9
                </span>
                License
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  (1) Users may download and print Zaminer website materials for your own, non-commercial use only,
                  including but not limited to printing out contracts for your own records, and may not distribute the
                  materials to third parties, speculative, commercial or other purposes. This license is automatically
                  revoked if you violate any of these restrictions and may be terminated by Zaminer at any time. Upon
                  terminating your viewing of these materials or upon the termination of this license, you must destroy
                  any downloaded materials in your possession whether in electronic or printed format.
                </p>
                <p>
                  (2) Permission is granted to temporarily download one copy of the materials on Zaminer website for
                  personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of
                  title, and under this license you may not: modify or copy the materials; use the materials for any
                  commercial purpose or for any public display (commercial or non-commercial); attempt to decompile or
                  reverse engineer any software contained on Zaminer website; or remove any copyright or other
                  proprietary notations from the materials. This license shall automatically terminate if you violate
                  any of these restrictions and may be terminated by Zaminer at any time. Upon terminating your viewing
                  of these materials or upon the termination of this license, you must destroy any downloaded materials
                  in your possession whether in electronic or printed format.
                </p>
              </div>
            </section>

            {/* Disclaimer */}
            <section className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  10
                </span>
                Disclaimer
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  All the information on this website is published in good faith and for general information purpose
                  only. Zaminer does not make any warranties about the completeness, reliability and accuracy of this
                  information. Any action you take upon the information you find on this website (Zaminer), is strictly
                  at your own risk. Zaminer will not be liable for any losses and/or damages in connection with the use
                  of our website.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </SiteLayout>
  )
}
