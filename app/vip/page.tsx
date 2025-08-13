import { SiteLayout } from "@/components/site-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowUp, RefreshCw, Shield, Crown } from "lucide-react"

const vipLevels = [
  { level: 1, investment: 5000, rateBonus: "0.01%", cashReward: 50 },
  { level: 2, investment: 10000, rateBonus: "0.02%", cashReward: 120 },
  { level: 3, investment: 30000, rateBonus: "0.03%", cashReward: 360 },
  { level: 4, investment: 60000, rateBonus: "0.10%", cashReward: 600 },
  { level: 5, investment: 100000, rateBonus: "0.15%", cashReward: 1500 },
  { level: 6, investment: 300000, rateBonus: "0.30%", cashReward: 9000 },
  { level: 7, investment: 500000, rateBonus: "0.50%", cashReward: 25000 },
  { level: 8, investment: 1000000, rateBonus: "1.00%", cashReward: 50000 },
  { level: 9, investment: 5000000, rateBonus: "1.50%", cashReward: 250000 },
  { level: 10, investment: 10000000, rateBonus: "1.80%", cashReward: 500000 },
]

const revenueSteps = [
  {
    step: 1,
    title: "Initial Investment: $5,000",
    description: "Maintain regular membership, enjoying the base rate of 1%",
    highlight: false,
  },
  {
    step: 2,
    title: "Additional Investment: $500 → Total $5,300",
    description: "Automatically upgraded to VIP1",
    details: ["New return rate: 1% + 0.01% = 1.01%", "Eligible for $50 cash reward"],
    highlight: true,
  },
  {
    step: 3,
    title: "Further Investment: $7,000 → Total $12,300",
    description: "Upgraded to VIP2",
    details: ["New return rate: 1% + 0.02% = 1.02%", "Additional $120 cash reward"],
    highlight: true,
  },
]

export default function VIPPage() {
  return (
    <SiteLayout>
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-background via-card to-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Crown className="h-12 w-12 text-primary" />
              <h1 className="text-4xl lg:text-5xl font-bold">
                <span className="text-gradient">Za Miner VIP</span> Membership Benefits
              </h1>
            </div>
            <p className="text-xl text-muted-foreground mb-8">
              Unlock exclusive rewards and enhanced returns with our premium VIP membership program
            </p>
          </div>
        </div>
      </section>

      {/* VIP Levels Table */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="gradient-card border-border/50 overflow-hidden">
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-2xl font-bold">VIP Membership Tiers</CardTitle>
              <CardDescription>Higher investment levels unlock better rates and exclusive cash rewards</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/20">
                      <th className="text-left p-4 font-semibold text-primary">VIP Level</th>
                      <th className="text-left p-4 font-semibold text-primary">Cumulative Investment (USD)</th>
                      <th className="text-left p-4 font-semibold text-primary">Rate Bonus</th>
                      <th className="text-left p-4 font-semibold text-primary">Cash Reward</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vipLevels.map((level, index) => (
                      <tr
                        key={level.level}
                        className={`border-b border-border/50 hover:bg-muted/10 transition-colors ${
                          level.level === 5 ? "bg-primary/5" : ""
                        }`}
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <Badge
                              variant={level.level === 5 ? "default" : "secondary"}
                              className={level.level === 5 ? "gradient-primary text-black" : ""}
                            >
                              VIP {level.level}
                            </Badge>
                            {level.level === 5 && <span className="text-xs text-primary">Popular</span>}
                          </div>
                        </td>
                        <td className="p-4 font-semibold">${level.investment.toLocaleString()}</td>
                        <td className="p-4 font-semibold text-primary">{level.rateBonus}</td>
                        <td className="p-4 font-semibold text-green-400">${level.cashReward.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* VIP Features */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="gradient-card border-border/50">
              <CardHeader className="text-center">
                <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <ArrowUp className="h-8 w-8 text-black" />
                </div>
                <CardTitle className="text-xl">Automatic Upgrade Mechanism</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground mb-4">
                  When your cumulative investment reaches the corresponding level threshold, the system will
                  automatically upgrade your membership level at 00:00 the next day, triggering the corresponding
                  benefits.
                </p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Instant level recognition</li>
                  <li>• Automatic benefit activation</li>
                  <li>• No manual intervention required</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="gradient-card border-border/50">
              <CardHeader className="text-center">
                <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <RefreshCw className="h-8 w-8 text-black" />
                </div>
                <CardTitle className="text-xl">Compound Return Model</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground mb-4">
                  In the Zaminer ecosystem, the base return rate is 1%. VIP's 0.01% = 1.01%. Rate Bonus: Cash rewards
                  are automatically sent to your account.
                </p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Base rate: 1.0% daily</li>
                  <li>• VIP bonus stacks on top</li>
                  <li>• Automatic reward distribution</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="gradient-card border-border/50">
              <CardHeader className="text-center">
                <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-black" />
                </div>
                <CardTitle className="text-xl">Tier Coverage Rule</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground mb-4">
                  When reaching the conditions for a higher level, you can simultaneously receive unclaimed cash rewards
                  from $50,000, you can claim cash rewards from both VIP1 and VIP2, a total of $ 170.
                </p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Retroactive reward claiming</li>
                  <li>• No missed benefits</li>
                  <li>• Cumulative reward system</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Revenue Demonstration */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Revenue Demonstration Case</h2>
              <p className="text-muted-foreground">User A's investment development path:</p>
            </div>

            <div className="space-y-6">
              {revenueSteps.map((step, index) => (
                <Card
                  key={step.step}
                  className={`gradient-card border-border/50 ${step.highlight ? "border-primary/50 bg-primary/5" : ""}`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                          step.highlight ? "gradient-primary text-black" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {step.step}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                        <p className="text-muted-foreground mb-3">{step.description}</p>
                        {step.details && (
                          <div className="space-y-1">
                            {step.details.map((detail, idx) => (
                              <div key={idx} className="flex items-center gap-2 text-sm">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                <span className={step.highlight ? "text-primary font-medium" : "text-muted-foreground"}>
                                  {detail}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="gradient-card border-primary/50 mt-8">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4 text-primary">Start Earning Now!</h3>
                <p className="text-muted-foreground mb-4">
                  Share your referral link, invite your friends to register and invest, and watch your income grow
                  through our multi-level referral system and enjoy the benefits of a multi-level referral system with
                  ongoing rewards!
                </p>
                <Button className="gradient-primary text-black font-semibold">Get Your Referral Link</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Special Notes */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card className="gradient-card border-border/50">
              <CardHeader>
                <CardTitle className="text-xl text-center">Special Notes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <p>Cash rewards are automatically sent to your account</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <p>
                      Rate bonuses apply to all active projects, with new rates taking effect the next day after upgrade
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <p>Za Miner reserves the final right of interpretation for this system</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Ready to Upgrade Your Membership?</h2>
            <p className="text-muted-foreground mb-8">
              Start your journey to higher returns and exclusive benefits with our VIP membership program.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="gradient-primary text-black font-semibold px-8">
                Start Investing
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
