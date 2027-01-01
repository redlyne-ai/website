import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { GITHUB_URL, MARKETPLACE_URL, PYPI_URL, sections } from "@/lib/links"
import { ArrowRight, Github } from "lucide-react"

const links = [
  ...sections,
  { href: MARKETPLACE_URL, name: "VS Code Marketplace" },
  { href: PYPI_URL, name: "PyPI" },
  { href: GITHUB_URL, name: "GitHub" },
  { href: "mailto:info@redlyne.io", name: "Contact" },
]

export function Footer() {
  return (
    <>
      {/* CTA Section */}
      <section className="bg-primary py-16 text-primary-foreground md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
              Get Redlyne
            </h2>
            <p className="mt-4 max-w-xl text-pretty text-lg leading-relaxed">
              Free, also at work. Runs locally. Install in 30 seconds and start
              scanning your AI-generated code.
            </p>
            <p className="mt-6">
              Questions, partnerships, or commercial licensing?{" "}
              <a
                href="mailto:info@redlyne.io"
                className="whitespace-nowrap font-semibold underline underline-offset-4"
              >
                info@redlyne.io
              </a>
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              className="bg-black text-white hover:bg-black/80"
              asChild
            >
              <Link
                href={MARKETPLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Install for VS Code
                <ArrowRight />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/70 bg-transparent text-white hover:bg-white hover:text-black"
              asChild
            >
              <Link href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                <Github />
                View on GitHub
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-2">
              <Image
                src="/redlyne-icon.png"
                alt=""
                width={28}
                height={28}
                className="rounded-md"
              />
              <span className="text-lg font-bold text-foreground">
                Red<span className="text-primary">lyne</span>
              </span>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
              {links.map(({ href, name }) => (
                <Link
                  key={href}
                  href={href}
                  {...(href.startsWith("https:") && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  className="transition-colors hover:text-foreground"
                >
                  {name}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 text-[13px] text-muted-foreground md:flex-row md:justify-between">
            <p>
              Under the{" "}
              <a
                href={`${GITHUB_URL}/blob/main/LICENSE.md`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-foreground"
              >
                Functional Source License
              </a>
              : free to use, except in a commercial product or service that
              competes with Redlyne. Two years after its release, each version
              is also under Apache 2.0.
            </p>
            <p className="shrink-0">© {new Date().getFullYear()} Redlyne</p>
          </div>
        </div>
      </footer>
    </>
  )
}
