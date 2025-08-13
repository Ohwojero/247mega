import { SiteLayout } from "@/components/site-layout"
import { UserPlus, CreditCard, ArrowUpRight, ShoppingCart, ArrowRight, Users, ExternalLink } from "lucide-react"

const tutorialData = [
  {
    id: 1,
    icon: UserPlus,
    title: "How to register an account",
    description: "Step-by-step guide to creating your Zaminer account and getting started with cloud mining.",
    image: "/user-registration-tutorial.png",
  },
  {
    id: 2,
    icon: CreditCard,
    title: "How to recharge on the platform",
    description: "Learn how to deposit funds using various payment methods including crypto and fiat currencies.",
    image: "/payment-deposit-tutorial.png",
  },
  {
    id: 3,
    icon: ArrowUpRight,
    title: "How to withdraw money",
    description: "Complete guide on withdrawing your mining profits to your preferred payment method.",
    image: "/money-withdrawal-tutorial.png",
  },
  {
    id: 4,
    icon: ShoppingCart,
    title: "How to buy a contract",
    description: "Detailed instructions on purchasing mining contracts and maximizing your investment returns.",
    image: "/placeholder-wclvw.png",
  },
  {
    id: 5,
    icon: ExternalLink,
    title: "OKX exchange usage tutorial",
    description: "Comprehensive guide to using OKX exchange for cryptocurrency trading and transfers.",
    image: "/okx-exchange-interface.png",
    isExternal: true,
  },
  {
    id: 6,
    icon: ExternalLink,
    title: "Kraken User Guide",
    description: "Learn how to navigate and use Kraken exchange for secure cryptocurrency transactions.",
    image: "/kraken-exchange-tutorial.png",
    isExternal: true,
  },
  {
    id: 7,
    icon: ExternalLink,
    title: "Bitpanda usage tutorial",
    description: "Step-by-step tutorial for using Bitpanda exchange and its various features.",
    image: "/bitpanda-exchange-guide.png",
    isExternal: true,
  },
  {
    id: 8,
    icon: ExternalLink,
    title: "Nexo tutorial",
    description: "Complete guide to using Nexo platform for cryptocurrency lending and earning interest.",
    image: "/nexo-platform-tutorial.png",
    isExternal: true,
  },
  {
    id: 9,
    icon: Users,
    title: "Invite new users to get bonuses",
    description: "Learn how to use our referral system to earn additional income by inviting friends.",
    image: "/referral-bonus-system.png",
  },
  {
    id: 10,
    icon: ExternalLink,
    title: "Binance usage tutorial",
    description: "Comprehensive guide to using Binance, the world's largest cryptocurrency exchange.",
    image: "/binance-tutorial.png",
    isExternal: true,
  },
  {
    id: 11,
    icon: ExternalLink,
    title: "Coinbase usage tutorial",
    description: "Learn how to use Coinbase for buying, selling, and storing cryptocurrencies safely.",
    image: "/placeholder.svg?height=200&width=300",
    isExternal: true,
  },
]

function TutorialCard({ tutorial }: { tutorial: (typeof tutorialData)[0] }) {
  const Icon = tutorial.icon

  return (
    <div className="bg-gray-800/50 rounded-lg border border-gray-700/50 overflow-hidden hover:border-orange-500/50 transition-all duration-300 group">
      <div className="aspect-video overflow-hidden">
        <img
          src={tutorial.image || "/placeholder.svg"}
          alt={tutorial.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="p-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-lg flex items-center justify-center flex-shrink-0">
            <Icon className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-white font-semibold text-lg leading-tight">{tutorial.title}</h3>
        </div>

        <p className="text-gray-300 text-sm mb-4 leading-relaxed">{tutorial.description}</p>

        <button className="flex items-center gap-2 text-orange-400 hover:text-orange-300 font-medium transition-colors group/btn">
          Read More
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  )
}

export default function TutorialPage() {
  return (
    <SiteLayout>
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/tutorial-hero-bg-9KjLmRxVtQpWzNcEfGhYsUoIlMnPqR.png"
            alt="Cryptocurrency Tutorial Hero"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Tutorials & Guides</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Master cryptocurrency mining and trading with our comprehensive tutorials. Learn how to use Zaminer and
            popular exchanges to maximize your profits.
          </p>
        </div>
      </section>

      {/* Tutorial Grid */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tutorialData.map((tutorial) => (
              <TutorialCard key={tutorial.id} tutorial={tutorial} />
            ))}
          </div>
        </div>
      </section>

      {/* Help Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Need Personal Assistance?</h2>
          <p className="text-gray-300 text-lg mb-8">
            Our expert team is ready to provide personalized guidance and support for your cryptocurrency mining
            journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-semibold rounded-lg hover:from-orange-600 hover:to-yellow-600 transition-all duration-200">
              Get Personal Support
            </button>
            <button className="px-8 py-3 border border-gray-600 text-white font-semibold rounded-lg hover:bg-gray-800 transition-all duration-200">
              Schedule Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Chat Support */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="bg-green-500 text-white p-4 rounded-full shadow-lg cursor-pointer hover:bg-green-600 transition-colors">
          <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
        </div>

        {/* Chat popup */}
        <div className="absolute bottom-16 right-0 w-80 bg-white rounded-lg shadow-xl border border-gray-200 p-4 hidden">
          <div className="text-center mb-4">
            <p className="text-gray-600 text-sm">Please enter your message</p>
          </div>
          <div className="space-y-2 text-sm text-gray-600 mb-4">
            <p>If you have any questions, our customer service team is always here to help you!</p>
            <p className="text-green-600">Hello! 👋</p>
            <p className="text-green-600">Hey, I need some assistance</p>
            <p className="text-green-600">Hi, can you guide me?</p>
          </div>
          <input type="text" placeholder="Type here" className="w-full p-2 border border-gray-300 rounded text-sm" />
        </div>
      </div>
    </SiteLayout>
  )
}
