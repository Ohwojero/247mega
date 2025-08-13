import Link from "next/link"
import { Mail, MapPin, Youtube } from "lucide-react"
import { ZaminerLogo } from "@/components/zaminer-logo"

export function SiteFooter() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company info */}
          <div className="space-y-4">
            <ZaminerLogo />
            <p className="text-sm text-muted-foreground max-w-xs">
              With 247megafx, you can mine cryptocurrencies effortlessly—no specialized knowledge or expensive equipment
              needed. Simply register and start mining with just one click, unlocking a secure, efficient, and
              profitable mining experience tailored to your needs.
            </p>
          </div>

          {/* Explore links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/contracts" className="text-muted-foreground hover:text-foreground transition-colors">
                  Contracts
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="text-muted-foreground hover:text-foreground transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/affiliate" className="text-muted-foreground hover:text-foreground transition-colors">
                  Affiliate
                </Link>
              </li>
              <li>
                <Link href="/tutorial" className="text-muted-foreground hover:text-foreground transition-colors">
                  Tutorial
                </Link>
              </li>
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Useful Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">
                  Privacy and Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-foreground transition-colors">
                  Terms of Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>ceo@247megafx.com</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>500 Great West Road, Hounslow, Middlesex, United Kingdom, TW5 0TE</span>
              </li>
              <li className="flex items-center gap-2">
                <Youtube className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">YouTube</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="pt-8 border-t border-border">
          <div className="text-center text-sm text-muted-foreground">© 2020-2025, 247megafx.All Rights Reserved.</div>
        </div>
      </div>
    </footer>
  )
}
