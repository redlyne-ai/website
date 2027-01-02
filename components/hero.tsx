import Link from "next/link"
import { Button } from "@/components/ui/button"
import { EditorDemo } from "@/components/editor-demo"
import { MARKETPLACE_URL } from "@/lib/links"
import { ArrowDown, ArrowRight } from "lucide-react"

const otherWays = [
  { href: "#claude-code", name: "Claude Code" },
  { href: "#terminal", name: "Terminal (pip)" },
]

const tags = [
  "Deterministic engine",
  "Research-based rules",
  "Local execution",
  "Free, also at work",
]

export function Hero() {
  return (
    <section className="bg-[radial-gradient(60rem_40rem_at_75%_40%,hsl(var(--primary)/0.14),transparent)] pb-16 pt-28 md:pb-24 md:pt-36">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-14">
        <div>
          <h1 className="text-[2rem] font-bold leading-[1.15] tracking-tight text-foreground sm:text-5xl lg:text-[2.6rem] xl:text-[3.35rem]">
            Security for{" "}
            <span className="redline inline-block whitespace-nowrap">
              AI-generated code
            </span>
          </h1>

          {/* Tagline */}
          <p className="mt-8 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
            Built <span className="text-link">for</span> AI.{" "}
            Runs <span className="text-link">without</span> AI.
          </p>

          {/* Subheading */}
          <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Redlyne finds vulnerabilities in AI-generated Python code and helps
            you fix them. Use it in VS Code, with one-click patches, let Claude
            Code check what it writes, or run it in the terminal. Powered by a
            deterministic rule engine built on published security research — no
            LLM, no hallucinations, every flag is reproducible.
          </p>

          {/* CTA */}
          <p className="mt-8 font-semibold text-foreground">Get Redlyne for</p>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button size="lg" asChild>
              <Link
                href={MARKETPLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                VS Code
                <ArrowRight />
              </Link>
            </Button>
            {otherWays.map(({ href, name }) => (
              <Button
                key={href}
                size="lg"
                variant="outline"
                className="border-white/20 bg-transparent hover:bg-secondary"
                asChild
              >
                <a href={href}>
                  {name}
                  <ArrowDown />
                </a>
              </Button>
            ))}
          </div>

          {/* Tags */}
          <ul className="mt-8 flex flex-wrap gap-2 text-[13px] text-muted-foreground">
            {tags.map((tag) => (
              <li key={tag} className="rounded-full border border-border px-3 py-1">
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <EditorDemo />
      </div>
    </section>
  )
}
