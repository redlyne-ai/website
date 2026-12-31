import { ChevronDown } from "lucide-react"
import {
  alerts,
  before,
  datasets,
  measuredIn,
  parsable,
  patches,
  semgrepMeasuredIn,
  speed,
  tools,
  verdict,
  type Dataset,
  type Values,
} from "@/lib/figures"
import { GITHUB_URL } from "@/lib/links"

const count = (n: number) => n.toLocaleString("en-US")
const share = (part: number, whole: number) => `${Math.round((100 * part) / whole)}%`
const sum = (key: "programs" | "vulnerable") =>
  datasets.reduce((total, dataset) => total + dataset[key], 0)
const asF1 = (value: number) => value.toFixed(3)
const asPercentage = (value: number) => `${value.toFixed(1)}%`
const asTime = (ms: number) => (ms < 1000 ? `${ms} ms` : `${(ms / 1000).toFixed(1)} s`)

const [onPoisonPy, onSafeCoder] = patches
const shortFile = speed[0]
const longFile = speed[speed.length - 1]

const stats = [
  {
    value: `${onPoisonPy.clean} / ${onPoisonPy.patched}`,
    label: "Patches that clear the finding",
    description: `On PoisonPy, ${onPoisonPy.clean} of ${onPoisonPy.patched} patches remove the finding, add no new one, and still compile if the code did before. On SafeCoder, ${onSafeCoder.clean} of ${onSafeCoder.patched}. Checked with Redlyne's own rules, on programs that were not run.`,
  },
  {
    value: asTime(shortFile.ms),
    label: "To check a short file",
    description: `Median time from the command line, start of the tool included, for programs of ${shortFile.lines} lines. A file of ${count(longFile.lines)} lines takes ${asTime(longFile.ms)}.`,
  },
  {
    value: count(sum("programs")),
    label: "Programs evaluated",
    description: `${count(sum("vulnerable"))} of them vulnerable, from four public Python-vulnerability benchmarks. Redlyne analyzed every program, on every dataset.`,
  },
]

const commands = [
  ["Detection", "bench_baselines.py"],
  ["Alerts on the libraries", "bench_libraries.py"],
  ["Patches", "bench_remediation.py"],
  ["Speed", "bench_baselines.py", "--latency"],
]

export function Benchmark() {
  return (
    <section
      id="benchmark"
      className="border-t border-border bg-secondary/30 py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="max-w-4xl text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Benchmarked across four datasets, next to three other tools
        </h2>
        <p className="mt-4 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
          These are our own measurements, made in {measuredIn} (Semgrep in{" "}
          {semgrepMeasuredIn}) on public code: same files, same labels, so
          everyone can repeat them.
        </p>

        {/* Headline figures */}
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <div className="grid gap-x-12 gap-y-6 rounded-xl border border-border bg-card p-6 md:col-span-3 md:grid-cols-2 md:p-8">
            <div>
              <div className="text-7xl font-bold tracking-tight text-foreground md:text-8xl">
                {alerts.rate}
              </div>
              <h3 className="mt-3 text-lg font-semibold text-foreground">
                Alerts per 1,000 lines
              </h3>
              <p className="mt-1 max-w-lg leading-relaxed text-muted-foreground">
                On {alerts.libraries} well-known Python libraries,{" "}
                {alerts.lines} lines. Nearly all of that code is right, so a
                useful tool leaves it alone. The rules were developed on it,
                too, so yours may get more. What changed from version{" "}
                {before.version}, and what it costs, is in{" "}
                <A href={`${GITHUB_URL}/blob/main/CHANGELOG.md`}>
                  the changelog
                </A>
                .
              </p>
            </div>
            <div className="self-end">
              <Bars
                caption="Alerts per 1,000 lines"
                rows={[
                  { name: "Redlyne now", value: alerts.rate, isRedlyne: true },
                  { name: `Version ${before.version}`, value: before.rate },
                ]}
                max={before.rate}
                format={(value) => value.toFixed(1)}
              />
            </div>
          </div>
          {stats.map(({ value, label, description }) => (
            <div key={label} className="rounded-xl border border-border bg-card p-6">
              <div className="text-4xl font-bold tracking-tight text-foreground">
                {value}
              </div>
              <h3 className="mt-3 font-semibold text-foreground">{label}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>

        {/* The tools, dataset by dataset */}
        <h3 className="mt-16 text-2xl font-bold tracking-tight text-foreground">
          What each tool finds
        </h3>
        <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
          F1 weighs together how much a tool finds and how often it is right: 1
          is perfect. Where all the programs are vulnerable, recall is the share
          that it finds.
        </p>
        <div className="mt-8 grid gap-x-10 gap-y-12 md:grid-cols-2 xl:grid-cols-4">
          {datasets.map((dataset) => (
            <Comparison key={dataset.name} {...dataset} />
          ))}
        </div>
        <div className="mt-10 max-w-3xl space-y-3 leading-relaxed text-foreground">
          {verdict.map((sentence) => (
            <p key={sentence}>{sentence}</p>
          ))}
        </div>

        {/* The rest */}
        <div className="mt-12 divide-y divide-border border-y border-border">
          <Details title="Precision, recall and F1 on each dataset">
            <Results />
          </Details>

          <Details title="The patches, and what they don't guarantee">
            <Table
              head={["Dataset", "Patched", "Passed"]}
              rows={patches.map(({ dataset, vulnerable, patched, clean }) => [
                dataset,
                `${patched} of ${vulnerable} (${share(patched, vulnerable)})`,
                `${clean} of ${patched} (${share(clean, patched)})`,
              ])}
            />
            <p>
              A patch passes when the finding is gone, there is no new one, and
              the code compiles if it did before. The check is made with
              Redlyne&apos;s own rules, and the programs were not run: before the
              patch only {onPoisonPy.compiledBefore} of the {onPoisonPy.patched}{" "}
              of PoisonPy and {onSafeCoder.compiledBefore} of the{" "}
              {onSafeCoder.patched} of SafeCoder compile.
            </p>
            <p>
              Some replacements change what the program does:{" "}
              <code>json.loads()</code> can&apos;t read what{" "}
              <code>pickle.dumps()</code> wrote. Look at the change before you
              keep it.
            </p>
            <p>
              Semgrep <code>--autofix</code> patched {onPoisonPy.semgrep} of the{" "}
              {onPoisonPy.vulnerable} programs of PoisonPy and{" "}
              {onSafeCoder.semgrep} of the {onSafeCoder.vulnerable} functions of
              SafeCoder in {semgrepMeasuredIn}.
            </p>
          </Details>

          <Details title="Speed on longer files">
            <Table
              head={["File", "Lines", "Time"]}
              rows={speed.map(({ file, lines, ms }) => [
                file,
                count(lines),
                asTime(ms),
              ])}
            />
            <p>
              Median time to check one file from the command line, on a laptop,
              with the start of the tool. The three files are modules of
              Python&apos;s standard library. Redlyne is made for snippets and
              files of a few hundred lines.
            </p>
          </Details>

          <Details title="How to repeat the measurements">
            <ul className="space-y-2">
              {commands.map(([what, script, option]) => (
                <li key={what} className="sm:flex sm:gap-4">
                  <span className="block sm:w-48">{what}</span>
                  <code>
                    python tests/{script}{" "}
                    <span className="whitespace-nowrap">{option}</span>
                  </code>
                </li>
              ))}
            </ul>
            <p>
              The datasets and the other tools must be downloaded first:{" "}
              <A href={`${GITHUB_URL}/blob/main/tests/BENCHMARKS.md`}>
                the benchmark guide
              </A>{" "}
              says from where. The reports of our run are in{" "}
              <A href={`${GITHUB_URL}/tree/main/benchmarks`}>the repository</A>,
              except for the figures of version {before.version} and of Semgrep,
              and the speed.
            </p>
          </Details>
        </div>
      </div>
    </section>
  )
}

/** The headline measure of a dataset, from the best tool to the worst. */
function Comparison({ name, url, about, f1, recall }: Dataset) {
  const values = f1 ?? recall
  const rows = tools
    .flatMap((name, i) => {
      const value = values[i]
      return value === null ? [] : [{ name, value, isRedlyne: name === "Redlyne" }]
    })
    .sort((a, b) => b.value - a.value)
  const missing = tools.filter((_, i) => values[i] === null)

  return (
    <div className="flex flex-col">
      <h4 className="text-lg font-semibold text-foreground">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="underline-offset-4 hover:underline"
        >
          {name}
        </a>
      </h4>
      <p className="mb-5 mt-1 text-sm leading-relaxed text-muted-foreground xl:min-h-[4.5rem]">
        {about}
      </p>
      <Bars
        caption={`${name}: ${f1 ? "F1" : "Recall"}`}
        title={f1 ? "F1" : "Recall"}
        rows={rows}
        max={f1 ? 1 : 100}
        format={f1 ? asF1 : asPercentage}
      />
      {missing.length > 0 && (
        <p className="mt-2 text-sm text-muted-foreground">
          Not measured: {missing.join(", ")}
        </p>
      )}
    </div>
  )
}

type Bar = { name: string; value: number; isRedlyne?: boolean }

/** Horizontal bars, best first, the one of Redlyne in its colour. The best value is in bold. */
function Bars({
  caption,
  title,
  rows,
  max,
  format,
}: {
  caption: string
  title?: string
  rows: Bar[]
  max: number
  format: (value: number) => string
}) {
  return (
    <table className="w-full text-sm">
      <caption className="sr-only">{caption}</caption>
      {title && (
        <thead aria-hidden="true">
          <tr>
            <td colSpan={2} />
            <td className="pb-1 text-right text-[13px] text-muted-foreground">
              {title}
            </td>
          </tr>
        </thead>
      )}
      <tbody>
        {rows.map(({ name, value, isRedlyne }) => (
          <tr key={name}>
            <th
              scope="row"
              className={`whitespace-nowrap py-1.5 pr-3 text-left ${
                isRedlyne ? "font-semibold text-foreground" : "font-normal text-muted-foreground"
              }`}
            >
              {name}
            </th>
            <td className="w-full border-l border-white/25 py-1.5">
              <div
                className={`h-3 rounded-r ${isRedlyne ? "bg-primary" : "bg-[#6b6b6b]"}`}
                style={{ width: `${(100 * value) / max}%` }}
              />
            </td>
            <td
              className={`py-1.5 pl-3 text-right tabular-nums ${
                value === rows[0].value ? "font-bold text-foreground" : "text-muted-foreground"
              }`}
            >
              {format(value)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** The table of the README, with all the measures. */
function Results() {
  // From Redlyne to Bandit, so that a phone shows the first ones
  const row = (measure: string, values: Values, format: (value: number) => string) => [
    measure,
    ...cells(values, format).reverse(),
  ]
  return (
    <>
      <Table
        head={["", ...[...tools].reverse()]}
        rows={datasets.flatMap(({ name, precision, recall, f1 }) => [
          [name],
          ...(precision ? [row("Precision", precision, asPercentage)] : []),
          row("Recall", recall, asPercentage),
          ...(f1 ? [row("F1", f1, asF1)] : []),
        ])}
      />
      <p>
        The best value of each row is in bold, Pylint aside. What a tool
        can&apos;t parse counts as not flagged. On SafeCoder, PoisonPy and
        SecurityEval any finding counts; on the Copilot programs only those of
        the category of their weakness do (for CWE-522, credentials that
        aren&apos;t protected, also those about passwords in the code and weak
        digests). Pylint isn&apos;t measured there, because its findings have no
        category, and neither is Semgrep, which wasn&apos;t run with these
        labels.
      </p>
      <p>
        Bandit and Pylint can read {parsable.poisonpy} of the{" "}
        {datasets[2].programs} programs of PoisonPy, and{" "}
        {count(parsable.safecoder)} of the {count(datasets[0].programs)} functions
        of SafeCoder.
      </p>
      <p>
        Pylint looks for errors, not for vulnerabilities: most of what it finds
        here are undefined names and missing packages. Semgrep was measured in{" "}
        {semgrepMeasuredIn} with its <code>auto</code> rules, which change over
        time.
      </p>
    </>
  )
}

const cellPadding = "px-1.5 first:pl-3 last:pr-3 sm:px-3 sm:first:pl-4 sm:last:pr-4"

/** A row with one cell is the title of those below it. */
function Table({
  head,
  rows,
}: {
  head: string[]
  rows: React.ReactNode[][]
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-card">
      <table className="w-full text-[13px] sm:text-sm [&_strong]:text-foreground">
        <thead>
          <tr>
            {head.map((title, i) => (
              <th
                key={i}
                scope="col"
                className={`${cellPadding} py-3 font-medium ${
                  i ? "whitespace-nowrap text-right" : "text-left"
                } ${title === "Redlyne" ? "text-foreground" : ""}`}
              >
                {title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) =>
            row.length === 1 ? (
              <tr key={i}>
                <th
                  scope="rowgroup"
                  colSpan={head.length}
                  className="border-t border-border px-3 pb-1 pt-3 text-left font-semibold text-foreground sm:px-4"
                >
                  {row}
                </th>
              </tr>
            ) : (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td
                    key={j}
                    className={`${cellPadding} py-1.5 ${
                      j ? "whitespace-nowrap text-right tabular-nums" : "text-left"
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ),
          )}
        </tbody>
      </table>
    </div>
  )
}

/**
 * The cells of a row of figures, with the best in bold. Pylint is left out of
 * the race, as in the README: it looks for errors, not for vulnerabilities.
 */
function cells(values: Values, format: (value: number) => string) {
  const best = Math.max(
    ...values
      .filter((_, i) => tools[i] !== "Pylint")
      .filter((value) => value !== null),
  )
  return values.map((value, i) => {
    if (value === null) return "–"
    return value === best && tools[i] !== "Pylint" ? (
      <strong>{format(value)}</strong>
    ) : (
      format(value)
    )
  })
}

function Details({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-medium text-foreground hover:text-link focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown
          className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="max-w-4xl space-y-4 pb-8 leading-relaxed text-muted-foreground [&_code]:break-words [&_code]:rounded [&_code]:bg-secondary [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[13px] [&_code]:text-foreground">
        {children}
      </div>
    </details>
  )
}

function A({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-link underline-offset-2 hover:underline"
    >
      {children}
    </a>
  )
}
