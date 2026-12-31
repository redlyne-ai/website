"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GITHUB_URL, MARKETPLACE_URL, sections } from "@/lib/links"

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/redlyne-icon.png"
            alt=""
            width={36}
            height={36}
            className="rounded-md"
            priority
          />
          <span className="text-xl font-bold tracking-tight text-foreground">
            Red<span className="text-primary">lyne</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {sections.map(({ href, name }) => (
            <Link
              key={href}
              href={href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="hidden text-muted-foreground hover:bg-secondary hover:text-foreground lg:inline-flex"
            asChild
          >
            <Link href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              <Github />
              GitHub
            </Link>
          </Button>
          <Button size="sm" className="hidden sm:inline-flex" asChild>
            <Link
              href={MARKETPLACE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Install for VS Code
            </Link>
          </Button>
          <button
            type="button"
            className="-mr-2.5 flex h-11 w-11 items-center justify-center text-foreground lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="flex flex-col border-t border-border px-6 py-3 lg:hidden">
          {sections.map(({ href, name }) => (
            <Link
              key={href}
              href={href}
              className="py-3 text-muted-foreground hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              {name}
            </Link>
          ))}
          <Link
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3 text-muted-foreground hover:text-foreground"
            onClick={() => setMobileOpen(false)}
          >
            GitHub
          </Link>
          <Button className="my-3 sm:hidden" asChild>
            <Link
              href={MARKETPLACE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Install for VS Code
            </Link>
          </Button>
        </div>
      )}
    </header>
  )
}
