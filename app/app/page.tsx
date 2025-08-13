import { SiteLayout } from "@/components/site-layout"
import { Smartphone, Monitor, Download } from "lucide-react"

export default function AppPage() {
  return (
    <SiteLayout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-orange-400 mb-8">Let's start the mining journey!</h1>
          <div className="max-w-4xl mx-auto mb-12">
            <p className="text-lg text-gray-300 leading-relaxed">
              Zaminer is dedicated to providing a reliable and secure top-tier mining experience for users worldwide.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed mt-4">
              Join Zaminer and let your digital assets work for you while you enjoy mining rewards!
            </p>
          </div>

          {/* Treasure Chest Graphic */}
          <div className="mb-16">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/treasure-chest-mining-rewards-KjLmRxVtQpWzNcEfGhYsUoIlMnPqR.png"
              alt="Mining Treasure Chest"
              className="w-full max-w-md mx-auto"
            />
          </div>

          {/* Download Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="w-full sm:w-auto bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-bold py-4 px-8 rounded-lg hover:from-orange-600 hover:to-yellow-600 transition-all duration-200 flex items-center justify-center gap-3 min-w-[200px]">
              <Smartphone className="w-6 h-6" />
              <div className="text-left">
                <div className="text-sm opacity-90">Download for</div>
                <div className="text-lg font-bold">Android</div>
              </div>
              <Download className="w-5 h-5" />
            </button>

            <button className="w-full sm:w-auto bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-bold py-4 px-8 rounded-lg hover:from-orange-600 hover:to-yellow-600 transition-all duration-200 flex items-center justify-center gap-3 min-w-[200px]">
              <Smartphone className="w-6 h-6" />
              <div className="text-left">
                <div className="text-sm opacity-90">Download for</div>
                <div className="text-lg font-bold">iPhone</div>
              </div>
              <Download className="w-5 h-5" />
            </button>

            <button className="w-full sm:w-auto bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-bold py-4 px-8 rounded-lg hover:from-orange-600 hover:to-yellow-600 transition-all duration-200 flex items-center justify-center gap-3 min-w-[200px]">
              <Monitor className="w-6 h-6" />
              <div className="text-left">
                <div className="text-sm opacity-90">Download for</div>
                <div className="text-lg font-bold">Windows</div>
              </div>
              <Download className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Mobile Optimized</h3>
              <p className="text-gray-300 leading-relaxed">
                Mine cryptocurrencies on the go with our fully optimized mobile applications for iOS and Android
                devices.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Monitor className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Desktop Power</h3>
              <p className="text-gray-300 leading-relaxed">
                Access advanced features and detailed analytics with our comprehensive Windows desktop application.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Download className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Easy Installation</h3>
              <p className="text-gray-300 leading-relaxed">
                Quick and simple installation process gets you mining in minutes with our user-friendly setup wizard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* App Benefits */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-orange-400 text-center mb-12">Why Choose Our Apps?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700">
              <h3 className="text-xl font-semibold text-white mb-4">Real-Time Monitoring</h3>
              <p className="text-gray-300 leading-relaxed">
                Track your mining performance, earnings, and portfolio in real-time with detailed charts and analytics.
              </p>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700">
              <h3 className="text-xl font-semibold text-white mb-4">Secure Transactions</h3>
              <p className="text-gray-300 leading-relaxed">
                All transactions are protected with bank-level security and multi-factor authentication.
              </p>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700">
              <h3 className="text-xl font-semibold text-white mb-4">Instant Notifications</h3>
              <p className="text-gray-300 leading-relaxed">
                Get notified about mining rewards, contract completions, and important account updates instantly.
              </p>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700">
              <h3 className="text-xl font-semibold text-white mb-4">24/7 Support</h3>
              <p className="text-gray-300 leading-relaxed">
                Access customer support directly through the app with live chat and comprehensive help resources.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Start Mining Today</h2>
          <p className="text-gray-300 text-lg mb-8">
            Download the Zaminer app and begin your cryptocurrency mining journey with the most trusted platform in the
            industry.
          </p>
          <button className="px-8 py-3 bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-semibold rounded-lg hover:from-orange-600 hover:to-yellow-600 transition-all duration-200">
            Get Started Now
          </button>
        </div>
      </section>
    </SiteLayout>
  )
}
