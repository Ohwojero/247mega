import { SiteLayout } from "@/components/site-layout"
import { Cpu, Globe, Leaf, Target, Lightbulb, Users, Trophy, Download } from "lucide-react"

export default function AboutPage() {
  return (
    <SiteLayout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">About Zaminer</h1>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-300 leading-relaxed">
              <strong className="text-orange-400">ZA FUNDINGS LTD</strong> [Za miner] was founded in 2020 and is
              headquartered in the UK, is a pioneering leader in the cloud mining industry. With a strong focus on
              sustainability, we leverage clean energy to power cloud mining and build a secure, compliant, and
              transparent blockchain infrastructure. Our mission is to provide global users with efficient, intelligent
              cloud computing and seamless, one-click mining services.
            </p>
          </div>
        </div>
      </section>

      {/* Professional Certification */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/professional-certification-bg-KjLmRxVtQpWzNcEfGhYsUoIlMnPqR.png"
                alt="Professional Certification"
                className="w-full rounded-lg"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-orange-400 mb-6">Our Professional Certification</h2>
              <p className="text-gray-300 leading-relaxed mb-6">
                As an industry leader, Zaminer is proudly certified by the Financial Conduct Authority (FCA) in the UK,
                ensuring our platform meets the highest international standards and offers a safe and compliant
                investment environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technological Advantages */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-orange-400 text-center mb-12">Technological Advantages</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Cpu className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Cutting-Edge GPU Technology</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Utilizing the latest high-performance GPUs from NVIDIA and AMD, we achieve unparalleled mining
                efficiency with optimal energy consumption.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Global Data Center Network</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Over 100 advanced data centers strategically located across Europe, North America, and Asia, ensuring
                24/7 seamless operations.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Clean Energy Solutions</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Committed to sustainability, we use renewable energy sources such as solar and wind, creating an
                eco-friendly and sustainable mining ecosystem.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-orange-400 mb-8">
            Our Mission: Building a Sustainable Green Energy Future
          </h2>
          <div className="max-w-4xl mx-auto space-y-6 text-gray-300 leading-relaxed">
            <p>
              To drive innovation in the cloud computing industry and transform how humanity utilizes energy for
              sustainable development, creating long-term value for users.
            </p>
            <p>To drive innovation in the cloud computing industry and transform how humanity utilizes energy.</p>
            <p className="text-lg font-medium text-white">
              Join Zaminer today and experience the most powerful cloud mining platform in the world!
            </p>
          </div>
        </div>
      </section>

      {/* Vision Cards */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gray-800/50 border border-orange-500/30 rounded-lg p-6 text-center">
              <Target className="w-12 h-12 text-orange-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-orange-400 mb-3">Our Vision</h3>
              <p className="text-gray-300 text-sm">Becoming the World's Leading Cloud Computing Brand</p>
            </div>
            <div className="bg-gray-800/50 border border-orange-500/30 rounded-lg p-6 text-center">
              <Lightbulb className="w-12 h-12 text-orange-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-orange-400 mb-3">Technological Innovation</h3>
              <p className="text-gray-300 text-sm">
                Leading the way in green cloud mining technology to become the most valuable brand in the industry.
              </p>
            </div>
            <div className="bg-gray-800/50 border border-orange-500/30 rounded-lg p-6 text-center">
              <Users className="w-12 h-12 text-orange-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-orange-400 mb-3">User Value</h3>
              <p className="text-gray-300 text-sm">
                Delivering premium products and services to maximize returns on investments, empowering users to achieve
                financial independence and join the ranks of crypto millionaires in the next decade.
              </p>
            </div>
            <div className="bg-gray-800/50 border border-orange-500/30 rounded-lg p-6 text-center">
              <Trophy className="w-12 h-12 text-orange-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-orange-400 mb-3">Millionaire Program</h3>
              <p className="text-gray-300 text-sm">
                We guarantee that every user's investment will generate stable returns, empowering users to achieve
                financial independence and join the ranks of crypto millionaires in the next decade.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certificate of Incorporation */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-orange-400 text-center mb-12">Certificate Of Incorporation</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/certificate-incorporation-doc-9KjLmRxVtQpWzNcEfGhYsUoIlMnPqR.png"
                alt="Certificate of Incorporation"
                className="w-full rounded-lg border border-gray-700"
              />
            </div>
            <div className="bg-gray-800/50 rounded-lg p-8 border border-gray-700">
              <h3 className="text-2xl font-bold text-orange-400 mb-6">ZA FUNDINGS LTD</h3>
              <div className="space-y-4">
                <div className="border border-orange-500/30 rounded-lg p-4">
                  <p className="text-gray-300">
                    <strong className="text-white">Company Number:</strong> 12906687
                  </p>
                </div>
                <div className="border border-orange-500/30 rounded-lg p-4">
                  <p className="text-gray-300">
                    <strong className="text-white">Registered Address:</strong> 500 Great West Road, Hounslow,
                    Middlesex, United Kingdom, TW5 0TE
                  </p>
                </div>
                <div className="border border-orange-500/30 rounded-lg p-4">
                  <p className="text-gray-300">
                    <strong className="text-white">Company type:</strong> Private Limited Company
                  </p>
                </div>
                <div className="border border-orange-500/30 rounded-lg p-4">
                  <p className="text-gray-300">
                    <strong className="text-white">Incorporation Date:</strong> 25 September 2020
                  </p>
                </div>
              </div>
              <div className="flex gap-4 mt-6">
                <button className="px-6 py-2 bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-semibold rounded-lg hover:from-orange-600 hover:to-yellow-600 transition-all duration-200">
                  Check Online
                </button>
                <button className="px-6 py-2 bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-semibold rounded-lg hover:from-orange-600 hover:to-yellow-600 transition-all duration-200 flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Download PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
