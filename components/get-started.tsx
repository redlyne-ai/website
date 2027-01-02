import { CopyCommand } from "@/components/copy-command"
import { ASSISTANTS_URL, MARKETPLACE_URL, PYPI_URL } from "@/lib/links"

/** The ways to use Redlyne, each with what to copy. None of them needs another one. */
export function GetStarted() {
  return (
    <section id="get-started" className="scroll-mt-16 pb-16 md:pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Use it where you write code
        </h2>
        <p className="mt-4 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
          The same rules in three places. Choose one: none of them needs the
          others.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <Way id="vs-code" title="VS Code" href={MARKETPLACE_URL} link="Open the Marketplace">
            <p>
              Underlines the lines with a problem when you open or save a file,
              and has one-click patches.
            </p>
            <CopyCommand command="code --install-extension redlyne.redlyne-ai" />
          </Way>

          <Way
            id="claude-code"
            title="Claude Code"
            href={ASSISTANTS_URL}
            link="Codex, Copilot and Cursor"
          >
            <p>
              Claude Code can check the Python code that it has just written,
              and correct it. You don&apos;t need VS Code.
            </p>
            <CopyCommand command="pip install redlyne" />
            <CopyCommand command="claude mcp add --scope user redlyne -- redlyne --mcp" />
            <p className="mt-3">
              To have it always done, write in your <Code>CLAUDE.md</Code>:
              &ldquo;Check the Python code that you write with Redlyne.&rdquo;
            </p>
          </Way>

          <Way id="terminal" title="Terminal" href={PYPI_URL} link="See it on PyPI">
            <p>
              A command for files, for code that you paste and for what has
              changed in Git.
            </p>
            <CopyCommand command="pip install redlyne" />
            <p className="mt-3">
              Then <Code>redlyne app.py</Code> checks a file, and{" "}
              <Code>redlyne --changed</Code> only what is new since your last
              commit.
            </p>
          </Way>
        </div>

        <p className="mt-6 leading-relaxed text-muted-foreground">
          It needs Python 3.10 or newer on your PATH and, for the extension, VS
          Code 1.89 or newer. Windows, macOS or Linux.
        </p>
      </div>
    </section>
  )
}

function Way({
  id,
  title,
  href,
  link,
  children,
}: {
  id: string
  title: string
  href: string
  link: string
  children: React.ReactNode
}) {
  return (
    <div
      id={id}
      className="flex scroll-mt-24 flex-col lg:scroll-mt-64 rounded-xl border border-border bg-card p-6 leading-relaxed text-muted-foreground target:border-primary"
    >
      <h3 className="mb-2 text-xl font-semibold text-foreground">{title}</h3>
      {children}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto pt-5 text-link underline-offset-2 hover:underline"
      >
        {link} →
      </a>
    </div>
  )
}

function Code({ children }: { children: string }) {
  return (
    <code className="whitespace-nowrap font-mono text-[13px] text-foreground">
      {children}
    </code>
  )
}
