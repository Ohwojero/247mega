import { SiteLayout } from "@/components/site-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, DollarSign, Share2, Gift, TrendingUp, LinkIcon, UserPlus, Wallet } from "lucide-react"

const referralLevels = [
  {
    level: 1,
    title: "Level 1",
    subtitle: "Direct Referral Rewards",
    commission: "7%",
    description:
      "When a user A, referred directly by you, makes an investment, you earn 7% of their investment amount.",
    color: "from-yellow-400 to-orange-500",
    icon: Users,
  },
  {
    level: 2,
    title: "Level 2",
    subtitle: "Indirect Referral Rewards",
    commission: "3%",
    description: "When user A refers B, you earn 3% on all investments made by B.",
    color: "from-orange-400 to-red-500",
    icon: Share2,
  },
  {
    level: 3,
    title: "Level 3",
    subtitle: "Indirect Referral Rewards",
    commission: "1%",
    description: "When user B refers C, you earn 1% on all investments made by C.",
    color: "from-red-400 to-pink-500",
    icon: Gift,
  },
]

const affiliateSteps = [
  {
    step: 1,
    title: "Sign up and get a referral link.",
    icon: UserPlus,
  },
  {
    step: 2,
    title: "Invite your friends use referral link.",
    icon: Share2,
  },
  {
    step: 3,
    title: "Referrals buy packages.",
    icon: DollarSign,
  },
  {
    step: 4,
    title: "Get Your Reward.",
    icon: Wallet,
  },
]

export default function AffiliatePage() {
  return (
    <SiteLayout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-background via-card to-background relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-primary rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="gradient-primary text-black font-semibold px-4 py-2 mb-6 text-lg">REFERRAL SYSTEM</Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Become Our <span className="text-gradient">Affiliate Partner</span> and Boost Your Earnings Effortlessly!
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Join our affiliate program and unlock a simple and effective way to grow your income. By sharing your
              unique referral link with friends, family, and online networks, you can earn commissions through a
              multi-level referral system—even without investing yourself! Join our affiliate program and unlock a
              simple and effective way to grow your income.
            </p>
            <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                <span>Multi-level rewards</span>
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-primary" />
                <span>Instant payouts</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                <span>Unlimited referrals</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How It Works:</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our three-level referral system ensures you earn from multiple generations of referrals
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {referralLevels.map((level, index) => {
              const IconComponent = level.icon
              return (
                <Card
                  key={level.level}
                  className="gradient-card border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
                >
                  <CardHeader className="text-center pb-6">
                    <div
                      className={`w-20 h-20 rounded-full bg-gradient-to-br ${level.color} flex items-center justify-center mx-auto mb-4`}
                    >
                      <IconComponent className="h-10 w-10 text-white" />
                    </div>
                    <CardTitle className="text-2xl font-bold">{level.title}</CardTitle>
                    <CardDescription className="text-lg font-semibold text-primary">{level.subtitle}</CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="mb-4">
                      <span className="text-4xl font-bold text-gradient">{level.commission}</span>
                      <span className="text-muted-foreground ml-2">commission</span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{level.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Three-Level Reward System Example */}
          <Card className="gradient-card border-primary/50 max-w-4xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Three-Level Reward System Example:</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground">Share Your Link</div>
                  <div className="text-sm">Send your unique referral link to your network</div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground">Earn Commissions</div>
                  <div className="text-sm">
                    Receive a 7% commission for every investment made by your direct referrals
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground">Multi-Level Rewards</div>
                  <div className="text-sm">
                    Additionally, earn 3% commissions from the investments of referrals brought in by your network
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Example Calculation */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">FOR Example</h2>
              <p className="text-muted-foreground">See how much you can earn with our referral system</p>
            </div>

            <Card className="gradient-card border-border/50">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-black">A</span>
                    </div>
                    <h3 className="font-semibold mb-2">If your direct referral A invests $1,000</h3>
                    <p className="text-2xl font-bold text-primary">You'll get 7%: $70</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-black">B</span>
                    </div>
                    <h3 className="font-semibold mb-2">If A refers B, and B invests $1,000</h3>
                    <p className="text-2xl font-bold text-primary">You'll get 3%: $30</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-black">C</span>
                    </div>
                    <h3 className="font-semibold mb-2">If B refers C, and C invests $1,000</h3>
                    <p className="text-2xl font-bold text-primary">You'll get 1%: $10</p>
                  </div>
                </div>
                <div className="text-center mt-8 pt-8 border-t border-border">
                  <h3 className="text-xl font-semibold mb-2">Total Earnings from this example:</h3>
                  <p className="text-3xl font-bold text-gradient">$110</p>
                  <p className="text-muted-foreground mt-2">From just one referral chain!</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Affiliate Program Benefits */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our affiliate program includes many benefits</h2>
            <p className="text-muted-foreground">Simple steps to start earning with our referral system</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {affiliateSteps.map((step, index) => {
              const IconComponent = step.icon
              return (
                <Card
                  key={step.step}
                  className="gradient-card border-border/50 text-center hover:border-primary/50 transition-colors"
                >
                  <CardContent className="p-6">
                    <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-black">{step.step}</span>
                    </div>
                    <IconComponent className="h-8 w-8 text-primary mx-auto mb-3" />
                    <p className="font-semibold">{step.title}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="text-center">
            <Card className="gradient-card border-primary/50 max-w-2xl mx-auto">
              <CardContent className="p-8">
                <div className="flex items-center justify-center gap-4 mb-6">
                  <img
                    src="/cryptocurrency-coins-stack.png"
                    alt="Cryptocurrency coins"
                    className="w-20 h-20 object-contain"
                  />
                </div>
                <Button size="lg" className="gradient-primary text-black font-semibold px-8">
                  Refer Friends
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Additional Benefits */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Why Choose Our Affiliate Program?</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="gradient-card border-border/50">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <TrendingUp className="h-8 w-8 text-primary" />
                    <CardTitle>High Commission Rates</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Earn up to 7% commission on direct referrals and additional income from multi-level referrals.
                  </p>
                </CardContent>
              </Card>

              <Card className="gradient-card border-border/50">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <DollarSign className="h-8 w-8 text-primary" />
                    <CardTitle>Instant Payouts</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Receive your commissions instantly when your referrals make investments. No waiting periods.
                  </p>
                </CardContent>
              </Card>

              <Card className="gradient-card border-border/50">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <LinkIcon className="h-8 w-8 text-primary" />
                    <CardTitle>Easy Sharing</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Get your unique referral link and share it anywhere - social media, email, or direct messaging.
                  </p>
                </CardContent>
              </Card>

              <Card className="gradient-card border-border/50">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Users className="h-8 w-8 text-primary" />
                    <CardTitle>No Limits</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Refer unlimited users and build your network. The more you refer, the more you earn.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Earning?</h2>
            <p className="text-muted-foreground mb-8">
              Join thousands of affiliates who are already earning passive income through our referral program.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="gradient-primary text-black font-semibold px-8">
                Get Your Referral Link
              </Button>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
