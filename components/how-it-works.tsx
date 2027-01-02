const steps = [
  {
    title: "Open or save a Python file",
    text: "Redlyne checks by itself the lines that are new since your last commit, also those that a coding agent has written. To check any other code, select it, right-click and choose Redlyne: Run Analysis.",
  },
  {
    title: "Read what is wrong",
    text: "The lines with a problem are underlined. Point at one to read why, with a link to the page about that kind of weakness (CWE).",
  },
  {
    title: "Accept the patch",
    text: "Select the lines and run the analysis. Where Redlyne has a replacement, it asks before it changes your file. Look at the change, and undo it if it isn't what you want. Where it has none, the light bulb copies a request for your AI assistant.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          In VS Code: three steps, without leaving the editor
        </h2>
        <ol className="mt-10 grid gap-8 lg:grid-cols-3 lg:gap-12">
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
    </section>
  )
}
