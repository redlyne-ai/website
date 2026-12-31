import { rules } from "@/lib/figures"

const papers = [
  {
    title: "Detection engine",
    text: "Redlyne started from version 2.0 of DeVAIC, which extends the rule set of this paper. It has fewer rules now, which ask for more, and new kinds of them: some read whole statements instead of lines, and some follow a value through the file.",
    authors: "Cotroneo, D., De Luca, R., Liguori, P. (2025).",
    paper: "DeVAIC: A tool for security assessment of AI-generated code.",
    venue: "Information and Software Technology, 177, 107572.",
    doi: "10.1016/j.infsof.2024.107572",
  },
  {
    title: "Automated remediation",
    text: `Redlyne extends pattern-based patching with multi-line template rules, and with the conditions under which a patch is safe. ${rules.withAdvice} rules say how to fix the code, and ${rules.withPatch} of them can rewrite it.`,
    authors: "Altiero, F., Cotroneo, D., De Luca, R., Liguori, P. (2025).",
    paper:
      "Securing AI Code Generation Through Automated Pattern-Based Patching.",
    venue:
      "55th Annual IEEE/IFIP International Conference on Dependable Systems and Networks Workshops (DSN-W), pp. 282–289.",
    doi: "10.1109/DSN-W65791.2025.00077",
  },
  {
    title: "One of the benchmarks",
    text: "PoisonPy, one of the four datasets that Redlyne is measured on, comes from the same research group. The other three don't.",
    authors: "Cotroneo, D., Improta, C., Liguori, P., Natella, R. (2024).",
    paper:
      "Vulnerabilities in AI Code Generators: Exploring Targeted Data Poisoning Attacks.",
    venue:
      "Proceedings of the 32nd IEEE/ACM International Conference on Program Comprehension (ICPC '24), pp. 280–292.",
    doi: "10.1145/3643916.3644416",
  },
]

export function Research() {
  return (
    <section
      id="research"
      className="border-t border-border py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Built on published research
        </h2>
        <p className="mt-4 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Redlyne builds on two peer-reviewed lines of work: the detection
          engine and the automated remediation approach.
        </p>

        <div className="mt-12 divide-y divide-border border-y border-border">
          {papers.map(({ title, text, authors, paper, venue, doi }) => (
            <div
              key={doi}
              className="grid gap-x-12 gap-y-3 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]"
            >
              <h3 className="text-lg font-semibold text-foreground">{title}</h3>
              <div className="max-w-3xl">
                <p className="leading-relaxed text-foreground">{text}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {authors} &quot;{paper}&quot; <em>{venue}</em>{" "}
                  <a
                    href={`https://doi.org/${doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-words text-link underline-offset-2 hover:underline"
                  >
                    DOI {doi}
                  </a>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
