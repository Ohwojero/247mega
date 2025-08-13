"use client"

import { useState } from "react"
import { SiteLayout } from "@/components/site-layout"
import {
  ChevronDown,
  Calculator,
  Shield,
  Settings,
  TrendingUp,
  CreditCard,
  Clock,
  Package,
  DollarSign,
  ArrowUpRight,
  Percent,
  RefreshCw,
  Lock,
  BarChart3,
  Users,
  HelpCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"

const faqData = [
  {
    id: 1,
    icon: Calculator,
    question: "What is Zaminer?",
    answer:
      "Zaminer is a leading cloud mining platform that allows users to mine cryptocurrencies without the need for expensive hardware or technical expertise. We provide secure, efficient, and profitable mining services with just one click.",
  },
  {
    id: 2,
    icon: Shield,
    question: "Is Zaminer legal?",
    answer:
      "Yes, Zaminer is fully legal and regulated. We are certified by the Financial Conduct Authority (FCA) in the UK and comply with all international standards for cryptocurrency mining and investment services.",
  },
  {
    id: 3,
    icon: Settings,
    question: "How does Zaminer work?",
    answer:
      "Zaminer operates through cloud mining technology. You purchase mining contracts, and our advanced mining infrastructure handles all the technical aspects. Your earnings are automatically calculated and distributed to your account daily.",
  },
  {
    id: 4,
    icon: TrendingUp,
    question: "How to Earn Passive Income with Zaminer",
    answer:
      "Simply register an account, choose a mining contract that suits your budget, make your investment, and start earning daily profits. Our automated system ensures consistent returns without any effort from your side.",
  },
  {
    id: 5,
    icon: CreditCard,
    question: "Which payment systems can I use to pay?",
    answer:
      "We accept various payment methods including major cryptocurrencies (Bitcoin, Ethereum, USDT), bank transfers, credit/debit cards, and popular e-wallets. All transactions are secured with advanced encryption.",
  },
  {
    id: 6,
    icon: Clock,
    question: "When will my daily mining earnings be settled?",
    answer:
      "Daily mining earnings are automatically calculated and credited to your account every 24 hours at 00:00 UTC. You can view your earnings history and withdraw your profits at any time.",
  },
  {
    id: 7,
    icon: Package,
    question: "Can I buy multiple cloud mining contract packages?",
    answer:
      "Yes, you can purchase multiple mining contracts simultaneously. This allows you to diversify your mining portfolio and potentially increase your overall returns. Each contract operates independently.",
  },
  {
    id: 8,
    icon: DollarSign,
    question: "What are the minimum deposit and withdrawal amounts?",
    answer:
      "The minimum deposit is $50 USD, and the minimum withdrawal amount is $10 USD. These limits ensure efficient processing while keeping the platform accessible to all users.",
  },
  {
    id: 9,
    icon: ArrowUpRight,
    question: "How to withdraw the profits earned?",
    answer:
      "Navigate to your dashboard, click on 'Withdraw', select your preferred payment method, enter the amount, and confirm the transaction. Withdrawals are processed within 24-48 hours.",
  },
  {
    id: 10,
    icon: Percent,
    question: "What are the withdrawal fees?",
    answer:
      "Withdrawal fees vary by payment method: Cryptocurrency withdrawals have network fees, bank transfers have a 2% fee, and e-wallet withdrawals have a 1.5% fee. The first withdrawal each month is free for VIP members.",
  },
  {
    id: 11,
    icon: RefreshCw,
    question: "How to use the referral program?",
    answer:
      "Share your unique referral link with friends and family. When they register and make their first investment, you earn commissions up to 3 levels deep. Level 1: 7%, Level 2: 3%, Level 3: 1%.",
  },
  {
    id: 12,
    icon: Lock,
    question: "What should I do if I forget my password?",
    answer:
      "Click on 'Forgot Password' on the login page, enter your registered email address, and follow the instructions in the reset email. For additional security, you may need to verify your identity.",
  },
  {
    id: 13,
    icon: BarChart3,
    question: "accordion-collapse collapse show",
    answer:
      "This refers to our advanced analytics dashboard that shows detailed mining performance, earnings history, and portfolio statistics. You can expand or collapse different sections to customize your view.",
  },
  {
    id: 14,
    icon: Users,
    question: "Can I create multiple accounts?",
    answer:
      "Each user is allowed only one account per person to ensure fair distribution of resources and comply with our terms of service. Multiple accounts may result in suspension of all related accounts.",
  },
  {
    id: 15,
    icon: HelpCircle,
    question: "Will mining stop after closing the software?",
    answer:
      "No, cloud mining continues 24/7 regardless of whether you're online or offline. Our mining infrastructure operates continuously, and your earnings accumulate automatically even when you're not actively using the platform.",
  },
]

function FAQItem({ faq, isOpen, onToggle }: { faq: (typeof faqData)[0]; isOpen: boolean; onToggle: () => void }) {
  const Icon = faq.icon

  return (
    <div className="bg-gray-800/50 rounded-lg border border-gray-700/50 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full p-6 text-left flex items-center gap-4 hover:bg-gray-700/30 transition-colors"
      >
        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-lg flex items-center justify-center">
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-white font-semibold text-lg">{faq.question}</h3>
        </div>
        <ChevronDown
          className={cn("w-5 h-5 text-gray-400 transition-transform duration-200", isOpen && "rotate-180")}
        />
      </button>

      {isOpen && (
        <div className="px-6 pb-6">
          <div className="ml-16 text-gray-300 leading-relaxed">{faq.answer}</div>
        </div>
      )}
    </div>
  )
}

export default function FAQsPage() {
  const [openItems, setOpenItems] = useState<number[]>([])

  const toggleItem = (id: number) => {
    setOpenItems((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  return (
    <SiteLayout>
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/faq-mLgcZlRKciKeVLUiam84roPUFilPWn.png"
            alt="Cryptocurrency FAQ Hero"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Find answers to common questions about Zaminer's cloud mining platform, services, and how to maximize your
            cryptocurrency mining profits.
          </p>
        </div>
      </section>

      {/* FAQ Grid */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {faqData.map((faq) => (
              <FAQItem key={faq.id} faq={faq} isOpen={openItems.includes(faq.id)} onToggle={() => toggleItem(faq.id)} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Support Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Still Have Questions?</h2>
          <p className="text-gray-300 text-lg mb-8">
            Our customer support team is available 24/7 to help you with any questions or concerns about your mining
            experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-semibold rounded-lg hover:from-orange-600 hover:to-yellow-600 transition-all duration-200">
              Contact Support
            </button>
            <button className="px-8 py-3 border border-gray-600 text-white font-semibold rounded-lg hover:bg-gray-800 transition-all duration-200">
              Live Chat
            </button>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
