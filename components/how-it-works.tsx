import { CopyCommand } from "@/components/copy-command"

const steps = [
  {
    title: "Select the code",
    text: "Open a Python file, select the lines to check, right-click and choose Redlyne: Run Analysis.",
  },
  {
    title: "Read what is wrong",
    text: "The lines with a problem are underlined. Point at one to read why, with a link to the page about that kind of weakness (CWE).",
  },
  {
    title: "Accept the patch",
    text: "Where Redlyne has a replacement, it asks before it changes your file. Look at the change, and undo it if it isn't what you want.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)] lg:gap-20">
        <div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Three steps, without leaving the editor
          </h2>
          <ol className="mt-10 space-y-8">
            {steps.map(({ title, text }, i) => (
              <li key={title} className="flex gap-5">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold leading-9 text-foreground">
                    {title}
                  </h3>
                  <p className="mt-1 max-w-xl leading-relaxed text-muted-foreground">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="self-end rounded-xl border border-border bg-card p-6">
          <h3 className="text-lg font-semibold text-foreground">
            From the command line
          </h3>
          <CopyCommand command="code --install-extension redlyne.redlyne-ai" />
          <h3 className="mt-6 text-lg font-semibold text-foreground">
            What it needs
          </h3>
          <ul className="mt-2 space-y-1 leading-relaxed text-muted-foreground">
            <li>VS Code 1.89 or newer</li>
            <li>Python 3.10 or newer, on your PATH</li>
            <li>Windows, macOS or Linux</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
