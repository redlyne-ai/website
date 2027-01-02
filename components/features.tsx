import { alerts, owaspCategories, pieces, rules, weaknesses } from "@/lib/figures"
import { GITHUB_URL } from "@/lib/links"

const features = [
  {
    title: "Built for AI. Runs without AI.",
    description:
      "Redlyne uses a deterministic rule engine — no LLM, no probabilistic guesses, no hallucinated fixes. Every vulnerability flag and remediation suggestion is reproducible and auditable.",
  },
  {
    title: "Research-based rule set",
    description: `No AI runs when Redlyne checks your code: the same code always gives the same result. The rules started from those of security researchers (DeVAIC). They look for ${weaknesses.total} weaknesses (CWE), ${weaknesses.inOwaspLists} of them in the lists of the OWASP Top 10:2025, and were developed on public collections of vulnerable code, written by AI assistants and by people.`,
  },
  {
    title: "Reads incomplete code",
    description: `Assistants give you pieces of programs. Redlyne also checks a snippet that Python can't parse, because it is cut in the middle or was copied with something else around it. We cut ${pieces.programs} programs: ${pieces.noImports}% of the alerts are still there without the imports, and ${pieces.onlyFunction}% with only the function.`,
  },
  {
    title: "Quiet on correct code",
    description: `Values that were checked, escaped, quoted, or given to a query as its parameters aren't reported. On ${alerts.libraries} well-known Python libraries it gives ${alerts.rate} alerts for 1,000 lines.`,
  },
  {
    title: "Only what is new",
    description:
      "When you open or save a file, only the lines that have changed since the last commit are marked. What was there before doesn't get in your way, unless the change makes it unsafe. You can turn it off.",
  },
  {
    title: "One-click remediation",
    description:
      "Right-click any Python selection in your editor. Redlyne flags the vulnerabilities and, where it can, proposes a patched version you can apply with a single confirmation.",
  },
  {
    title: "Also in the terminal",
    description:
      "The same rules, as a command: for a piece of code that you paste, a file, or what has changed in Git. It can stop a commit that adds a problem, and it gives its results as JSON to scripts and coding agents.",
  },
  {
    title: "For your AI assistant, too",
    description:
      "Through the Model Context Protocol (MCP), a coding assistant can check what it has just written and correct it. Where Redlyne has no patch, VS Code copies a ready request that you can paste into the assistant that you use.",
  },
  {
    title: "Privacy by design",
    description:
      "Runs entirely on your machine. No code, no telemetry, no metadata is ever sent to a remote server. What you write stays with you.",
  },
]

const inWords = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "all"]

export function Features() {
  return (
    <section
      id="features"
      className="border-t border-border py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          A security scanner for the way you actually work
        </h2>
        <p className="mt-4 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
          We copy AI-generated snippets into our codebase throughout the day.
          Many security scanners need code that Python can parse — impractical
          for that kind of fast, snippet-level iteration. Redlyne
          is purpose-built for it, with a deterministic engine and a rule set
          that started from published research.
        </p>

        <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ title, description }) => (
            <div key={title}>
              <h3 className="text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>

        {/* What the rules look for */}
        <div className="mt-16 rounded-xl border border-border bg-card p-6 md:p-8">
          <h3 className="text-xl font-semibold text-foreground">
            {rules.total} rules, in {inWords[owaspCategories.length]} of the ten
            categories of the OWASP Top 10:2025
          </h3>
          <ul className="mt-5 grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {owaspCategories.map(({ code, name }) => (
              <li key={code} className="flex gap-3">
                <span className="font-mono text-sm leading-6 text-link">
                  {code}
                </span>
                <span className="text-foreground">{name}</span>
              </li>
            ))}
          </ul>
          <a
            href={`${GITHUB_URL}/blob/main/COVERAGE.md`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block text-link underline-offset-2 hover:underline"
          >
            See the full coverage breakdown →
          </a>
        </div>
      </div>
    </section>
  )
}
