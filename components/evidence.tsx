const figures = [
  {
    value: "76%",
    text: (
      <>
        of AI-generated Python code contains{" "}
        <strong>security vulnerabilities</strong>. Tested in 2025 across 609
        snippets from GitHub Copilot, Claude 3.7 Sonnet, and DeepSeek V3, with
        prompts made to test security.
      </>
    ),
    note: "For Copilot specifically, the rate climbs to 84%.",
    source: "IEEE DSN-W 2025",
    url: "https://doi.org/10.1109/DSN-W65791.2025.00077",
  },
  {
    value: "31%",
    text: (
      <>
        of GitHub Copilot&apos;s output is <strong>incomplete</strong> —
        missing imports or context. Almost one snippet in three ships without
        what it needs to actually run.
      </>
    ),
    note: "Across the major AI assistants, the average sits at ~13%.",
    source: "Information and Software Technology, 2025",
    url: "https://doi.org/10.1016/j.infsof.2024.107572",
  },
]

export function Evidence() {
  return (
    <section className="border-y border-border bg-secondary/30 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-muted-foreground">
          The reality of AI-generated Python code
        </p>
        <h2 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          <span className="inline-block">Most of it is insecure.</span>{" "}
          <span className="inline-block">A meaningful share is incomplete.</span>
        </h2>

        <div className="mt-12 grid gap-12 md:grid-cols-2 lg:gap-20">
          {figures.map(({ value, text, note, source, url }) => (
            <div key={value}>
              <div className="text-7xl font-bold tracking-tight text-primary md:text-8xl">
                {value}
              </div>
              <p className="mt-4 text-lg leading-relaxed text-foreground">
                {text}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {note} Source:{" "}
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-foreground"
                >
                  {source}
                </a>
              </p>
            </div>
          ))}
        </div>

        <p className="mt-14 max-w-3xl leading-relaxed text-muted-foreground">
          Vulnerable code that <em>is</em> complete? Static analyzers can flag
          it, but many of their alerts are about code that is fine. Vulnerable
          code that&apos;s <em>incomplete</em>? AST-based analyzers stop when
          Python can&apos;t parse the snippet, for example because it is cut in
          the middle.{" "}
          <span className="font-semibold text-foreground">
            Redlyne handles both, with deterministic rules that started from
            published research.
          </span>
        </p>
      </div>
    </section>
  )
}
