import { SiteLayout } from "@/components/site-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Shield, Zap, Globe, TrendingUp, Users, Award } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <SiteLayout>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-card"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  <span className="text-gradient">247megafx</span> Cloud Mining
                </h1>
                <div className="space-y-2">
                  <p className="text-xl lg:text-2xl font-semibold text-foreground">Secure and Efficient</p>
                  <p className="text-xl lg:text-2xl font-semibold text-foreground">Easy Profits</p>
                </div>
                <p className="text-muted-foreground text-lg max-w-lg">
                  247megafx is dedicated to providing a reliable and secure top-tier mining experience for users
                  worldwide. Join 247megafx and let your digital assets work for you while you enjoy mining rewards!
                </p>
              </div>
              <Button size="lg" className="gradient-primary text-black font-semibold px-8" asChild>
                <Link href="/register">Start Mining Now</Link>
              </Button>
            </div>
            <div className="relative">
              {/* 3D Mining Animation Placeholder */}
              <div className="relative w-full h-96 bg-gradient-to-br from-card to-muted rounded-2xl flex items-center justify-center">
                <img
                  src="/crypto-mining-animation.png"
                  alt="3D Mining Animation"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Workflow Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Explore our workflow</h2>
            <p className="text-muted-foreground">Learn about our easy 3-step mining process</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center gradient-card border-border/50">
              <CardHeader>
                <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-black">01</span>
                </div>
                <CardTitle>Create Account</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Create your account in 247megafx and get started with our secure platform
                </p>
              </CardContent>
            </Card>
            <Card className="text-center gradient-card border-border/50">
              <CardHeader>
                <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-black">02</span>
                </div>
                <CardTitle>Choose Plan</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Select a mining contract that fits your investment goals and budget
                </p>
              </CardContent>
            </Card>
            <Card className="text-center gradient-card border-border/50">
              <CardHeader>
                <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-black">03</span>
                </div>
                <CardTitle>Get Mining</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Start earning daily profits from your mining contracts automatically
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Mining Plans Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Mining Plan</h2>
            <p className="text-muted-foreground">
              Choose from a variety of contracts to help you maximize your earnings
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Litecoin and Bitcoin", price: "$100", daily: "$1.50", total: "$150", duration: "100 days" },
              { name: "Litecoin and Bitcoin", price: "$500", daily: "$7.50", total: "$750", duration: "100 days" },
              { name: "Litecoin and Bitcoin", price: "$1000", daily: "$15.00", total: "$1500", duration: "100 days" },
              { name: "Litecoin and Bitcoin", price: "$2000", daily: "$30.00", total: "$3000", duration: "100 days" },
            ].map((plan, index) => (
              <Card key={index} className="gradient-card border-border/50 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="w-full h-32 bg-muted rounded-lg mb-4 flex items-center justify-center">
                    <img
                      src="/cryptocurrency-mining-contract.png"
                      alt={plan.name}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                  <CardTitle className="text-lg">{plan.name}</CardTitle>
                  <CardDescription>Mining contract for {plan.duration}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Investment:</span>
                      <span className="font-semibold">{plan.price}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Daily Profit:</span>
                      <span className="font-semibold text-primary">{plan.daily}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Total Return:</span>
                      <span className="font-semibold">{plan.total}</span>
                    </div>
                  </div>
                  <Button className="w-full gradient-primary text-black font-medium">Buy Now</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About 247megafx Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">About 247megafx</h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                ZA FUNDINGS LTD. [ 247megafx ] was founded in 2020 and is headquartered in the UK,is a pioneering leader
                in the cloud mining industry. With a strong focus on sustainability, we leverage clean energy to power
                cloud mining and build a secure, compliant, and transparent blockchain infrastructure. Our mission is to
                provide global users with efficient, intelligent cloud computing and seamless, one-click mining
                services.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-3">
                    <Zap className="h-8 w-8 text-black" />
                  </div>
                  <h3 className="font-semibold mb-2">Cutting-Edge GPU Technology</h3>
                  <p className="text-sm text-muted-foreground">
                    Utilizing the latest high-performance GPUs from NVIDIA and AMD
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-3">
                    <Globe className="h-8 w-8 text-black" />
                  </div>
                  <h3 className="font-semibold mb-2">Global Data Center Network</h3>
                  <p className="text-sm text-muted-foreground">
                    Over 100 advanced data centers strategically located across Europe
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-3">
                    <Shield className="h-8 w-8 text-black" />
                  </div>
                  <h3 className="font-semibold mb-2">Clean Energy Solutions</h3>
                  <p className="text-sm text-muted-foreground">
                    We prioritize renewable energy sources such as solar and wind
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/placeholder-ew9y2.png"
                alt="About 247megafx"
                className="w-full h-96 object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Advantages Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our advantages</h2>
            <p className="text-muted-foreground">Why Choose 247megafx</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-black" />
              </div>
              <h3 className="font-semibold mb-2">High Efficiency</h3>
              <p className="text-sm text-muted-foreground">
                Our advanced mining infrastructure ensures maximum efficiency and profitability
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-black" />
              </div>
              <h3 className="font-semibold mb-2">Daily Profit</h3>
              <p className="text-sm text-muted-foreground">
                Receive consistent daily profits from your mining investments
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-black" />
              </div>
              <h3 className="font-semibold mb-2">Why Choose 247megafx</h3>
              <p className="text-sm text-muted-foreground">24/7 customer support from our team of mining experts</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-black" />
              </div>
              <h3 className="font-semibold mb-2">Proven Track Record</h3>
              <p className="text-sm text-muted-foreground">
                Years of successful mining operations with satisfied customers worldwide
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Crypto Price Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Crypto Price</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-4">
            {[
              { symbol: "BTC", name: "Bitcoin", price: "$45,230", change: "+2.5%" },
              { symbol: "ETH", name: "Ethereum", price: "$3,120", change: "+1.8%" },
              { symbol: "LTC", name: "Litecoin", price: "$180", change: "+3.2%" },
              { symbol: "BCH", name: "Bitcoin Cash", price: "$420", change: "-0.5%" },
              { symbol: "XRP", name: "Ripple", price: "$0.65", change: "+4.1%" },
              { symbol: "ADA", name: "Cardano", price: "$1.25", change: "+2.8%" },
            ].map((crypto, index) => (
              <Card key={index} className="text-center gradient-card border-border/50">
                <CardContent className="p-4">
                  <div className="font-bold text-lg">{crypto.symbol}</div>
                  <div className="text-sm text-muted-foreground mb-2">{crypto.name}</div>
                  <div className="font-semibold">{crypto.price}</div>
                  <Badge variant={crypto.change.startsWith("+") ? "default" : "destructive"} className="text-xs">
                    {crypto.change}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Transactions Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Latest Payment */}
            <div>
              <h3 className="text-2xl font-bold mb-6">Latest payment</h3>
              <Card className="gradient-card border-border/50">
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left p-4 text-sm font-medium text-muted-foreground">Username</th>
                          <th className="text-left p-4 text-sm font-medium text-muted-foreground">Amount</th>
                          <th className="text-left p-4 text-sm font-medium text-muted-foreground">Time</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { username: "user***123", amount: "$150.00", time: "2 min ago" },
                          { username: "miner***456", amount: "$75.50", time: "5 min ago" },
                          { username: "crypto***789", amount: "$200.25", time: "8 min ago" },
                          { username: "trader***012", amount: "$95.75", time: "12 min ago" },
                        ].map((payment, index) => (
                          <tr key={index} className="border-b border-border/50">
                            <td className="p-4 text-sm">{payment.username}</td>
                            <td className="p-4 text-sm font-medium text-primary">{payment.amount}</td>
                            <td className="p-4 text-sm text-muted-foreground">{payment.time}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Latest Deposit */}
            <div>
              <h3 className="text-2xl font-bold mb-6">Latest deposit</h3>
              <Card className="gradient-card border-border/50">
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left p-4 text-sm font-medium text-muted-foreground">Username</th>
                          <th className="text-left p-4 text-sm font-medium text-muted-foreground">Amount</th>
                          <th className="text-left p-4 text-sm font-medium text-muted-foreground">Time</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { username: "investor***234", amount: "$1,000.00", time: "1 min ago" },
                          { username: "holder***567", amount: "$500.00", time: "3 min ago" },
                          { username: "buyer***890", amount: "$2,500.00", time: "7 min ago" },
                          { username: "client***345", amount: "$750.00", time: "10 min ago" },
                        ].map((deposit, index) => (
                          <tr key={index} className="border-b border-border/50">
                            <td className="p-4 text-sm">{deposit.username}</td>
                            <td className="p-4 text-sm font-medium text-primary">{deposit.amount}</td>
                            <td className="p-4 text-sm text-muted-foreground">{deposit.time}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Blog</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "The Future of Cryptocurrency Mining",
                excerpt: "Explore the latest trends and technologies shaping the future of crypto mining...",
                date: "Dec 15, 2024",
                image: "cryptocurrency mining future trends technology",
              },
              {
                title: "Understanding Cloud Mining Benefits",
                excerpt: "Learn why cloud mining is becoming the preferred choice for crypto investors...",
                date: "Dec 12, 2024",
                image: "cloud mining benefits advantages",
              },
              {
                title: "Maximizing Your Mining Profits",
                excerpt: "Tips and strategies to optimize your mining returns and increase profitability...",
                date: "Dec 10, 2024",
                image: "mining profits optimization strategies",
              },
            ].map((post, index) => (
              <Card key={index} className="gradient-card border-border/50 hover:border-primary/50 transition-colors">
                <CardHeader className="p-0">
                  <img
                    src={`/abstract-geometric-shapes.png?height=200&width=300&query=${post.image}`}
                    alt={post.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                </CardHeader>
                <CardContent className="p-6">
                  <div className="text-sm text-muted-foreground mb-2">{post.date}</div>
                  <CardTitle className="text-lg mb-3">{post.title}</CardTitle>
                  <p className="text-muted-foreground text-sm mb-4">{post.excerpt}</p>
                  <Button variant="outline" size="sm">
                    Read More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Partners Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Partners</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8 items-center opacity-60">
            {["Google", "Microsoft", "Amazon", "NVIDIA", "Intel", "AMD", "Binance"].map((partner, index) => (
              <div key={index} className="text-center">
                <img
                  src={`/abstract-geometric-shapes.png?height=60&width=120&query=${partner} logo`}
                  alt={partner}
                  className="h-12 mx-auto grayscale hover:grayscale-0 transition-all"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
