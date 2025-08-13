import { SiteLayout } from "@/components/site-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Star, TrendingUp, Shield } from "lucide-react"

const miningContracts = [
  {
    id: 1,
    name: "Litecoin and Bitcoin",
    subtitle: "Lite contract with daily returns",
    price: 100,
    dailyProfit: 1.5,
    totalReturn: 150,
    duration: "100 days",
    profitRate: "1.5%",
    image: "litecoin bitcoin mining contract",
    popular: false,
  },
  {
    id: 2,
    name: "Litecoin and Bitcoin",
    subtitle: "Standard mining package",
    price: 500,
    dailyProfit: 7.5,
    totalReturn: 750,
    duration: "100 days",
    profitRate: "1.5%",
    image: "litecoin bitcoin mining contract standard",
    popular: true,
  },
  {
    id: 3,
    name: "Litecoin and Bitcoin",
    subtitle: "Premium mining solution",
    price: 1000,
    dailyProfit: 15,
    totalReturn: 1500,
    duration: "100 days",
    profitRate: "1.5%",
    image: "litecoin bitcoin mining contract premium",
    popular: false,
  },
  {
    id: 4,
    name: "Litecoin and Bitcoin",
    subtitle: "Professional mining package",
    price: 2000,
    dailyProfit: 30,
    totalReturn: 3000,
    duration: "100 days",
    profitRate: "1.5%",
    image: "litecoin bitcoin mining contract professional",
    popular: false,
  },
  {
    id: 5,
    name: "Ethereum Mining",
    subtitle: "ETH focused mining contract",
    price: 1500,
    dailyProfit: 24,
    totalReturn: 2400,
    duration: "100 days",
    profitRate: "1.6%",
    image: "ethereum mining contract",
    popular: false,
  },
  {
    id: 6,
    name: "Multi-Coin Mining",
    subtitle: "Diversified crypto mining",
    price: 3000,
    dailyProfit: 48,
    totalReturn: 4800,
    duration: "100 days",
    profitRate: "1.6%",
    image: "multi coin mining contract",
    popular: false,
  },
  {
    id: 7,
    name: "Bitcoin Cash Mining",
    subtitle: "BCH specialized contract",
    price: 800,
    dailyProfit: 12,
    totalReturn: 1200,
    duration: "100 days",
    profitRate: "1.5%",
    image: "bitcoin cash mining contract",
    popular: false,
  },
  {
    id: 8,
    name: "Dogecoin Mining",
    subtitle: "DOGE mining package",
    price: 600,
    dailyProfit: 9.6,
    totalReturn: 960,
    duration: "100 days",
    profitRate: "1.6%",
    image: "dogecoin mining contract",
    popular: false,
  },
  {
    id: 9,
    name: "Advanced Bitcoin",
    subtitle: "High-yield BTC mining",
    price: 5000,
    dailyProfit: 85,
    totalReturn: 8500,
    duration: "100 days",
    profitRate: "1.7%",
    image: "advanced bitcoin mining contract",
    popular: false,
  },
  {
    id: 10,
    name: "Enterprise Mining",
    subtitle: "Large scale mining solution",
    price: 10000,
    dailyProfit: 180,
    totalReturn: 18000,
    duration: "100 days",
    profitRate: "1.8%",
    image: "enterprise mining contract",
    popular: false,
  },
]

export default function ContractsPage() {
  return (
    <SiteLayout>
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/bitcoin-cryptocurrency-hero.png"
            alt="Bitcoin and Cryptocurrency Mining"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/60"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              <span className="text-gradient">Our Mining Plan</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Choose from our comprehensive selection of mining contracts designed to maximize your cryptocurrency
              earnings with guaranteed daily returns.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>Daily Payouts</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-primary" />
                <span>Secure Mining</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                <span>Guaranteed Returns</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mining Contracts Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {miningContracts.map((contract) => (
              <Card
                key={contract.id}
                className="relative gradient-card border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
              >
                {contract.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                    <Badge className="gradient-primary text-black font-semibold px-3 py-1">
                      <Star className="h-3 w-3 mr-1" />
                      Popular
                    </Badge>
                  </div>
                )}
                <CardHeader className="pb-4">
                  <div className="w-full h-32 bg-muted rounded-lg mb-4 overflow-hidden">
                    <img
                      src={`/abstract-geometric-shapes.png?height=128&width=256&query=${contract.image}`}
                      alt={contract.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardTitle className="text-lg font-bold">{contract.name}</CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">{contract.subtitle}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Contract Details */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Investment:</span>
                      <span className="font-bold text-lg">${contract.price.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Daily Profit:</span>
                      <span className="font-semibold text-primary">${contract.dailyProfit.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Total Return:</span>
                      <span className="font-semibold text-green-400">${contract.totalReturn.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Duration:</span>
                      <span className="font-medium">{contract.duration}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Daily Rate:</span>
                      <span className="font-medium text-primary">{contract.profitRate}</span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Progress</span>
                      <span>Available</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: "85%" }}></div>
                    </div>
                  </div>

                  {/* Buy Button */}
                  <Button className="w-full gradient-primary text-black font-semibold hover:opacity-90 transition-opacity">
                    Buy Now
                  </Button>

                  {/* Contract Features */}
                  <div className="pt-2 space-y-1">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CheckCircle className="h-3 w-3 text-primary" />
                      <span>Instant activation</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CheckCircle className="h-3 w-3 text-primary" />
                      <span>24/7 mining operation</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CheckCircle className="h-3 w-3 text-primary" />
                      <span>Automatic payouts</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose Our Mining Contracts?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our mining contracts are designed to provide you with the best possible returns while minimizing risk and
              complexity.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-black" />
              </div>
              <h3 className="font-semibold mb-2">Secure & Reliable</h3>
              <p className="text-sm text-muted-foreground">
                All contracts are backed by our secure mining infrastructure with 99.9% uptime guarantee.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-black" />
              </div>
              <h3 className="font-semibold mb-2">Guaranteed Returns</h3>
              <p className="text-sm text-muted-foreground">
                Fixed daily returns ensure predictable income from your mining investments.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-black" />
              </div>
              <h3 className="font-semibold mb-2">Easy Management</h3>
              <p className="text-sm text-muted-foreground">
                No technical knowledge required. Purchase and start earning immediately.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-black" />
              </div>
              <h3 className="font-semibold mb-2">24/7 Support</h3>
              <p className="text-sm text-muted-foreground">
                Our expert support team is available around the clock to assist you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Mining?</h2>
            <p className="text-muted-foreground mb-8">
              Join thousands of satisfied customers who are already earning daily profits from our mining contracts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="gradient-primary text-black font-semibold px-8">
                View All Contracts
              </Button>
              <Button size="lg" variant="outline">
                Contact Support
              </Button>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
