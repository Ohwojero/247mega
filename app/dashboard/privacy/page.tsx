import Link from "next/link"

export default function DashboardPrivacyPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Privacy and Policy</h1>
      </div>

      <div className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto">
            <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-white">Privacy Policy</h2>
          <p className="text-gray-400 max-w-md mx-auto">
            View our comprehensive privacy policy to understand how we collect, use, and protect your personal
            information.
          </p>
          <Link
            href="/privacy"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-semibold rounded-lg transition-all duration-200"
          >
            View Full Privacy Policy
          </Link>
        </div>
      </div>
    </div>
  )
}
