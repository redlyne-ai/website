/**
 * Every figure that the site shows about Redlyne and the other tools.
 *
 * They are those of "Measured performance" and "What's inside" in the README of
 * Redlyne (https://github.com/redlyne-ai/redlyne#measured-performance), in the
 * same order. After a new measurement change them here, and nowhere else.
 *
 * The page sorts the bars, puts the best values in bold and works out sums and
 * percentages by itself. It can't tell if `verdict` is still true: read it again.
 */

export const measuredIn = "January 2027"
export const semgrepMeasuredIn = "May 2026"

export const rules = {
  total: 169,
  withAdvice: 67, // say how to fix the code
  withPatch: 27, // can also rewrite it
}

/** The weaknesses (CWE) that the rules look for. */
export const weaknesses = { total: 70, inOwaspLists: 58 }

/** The categories of the OWASP Top 10:2025 that have rules. */
export const owaspCategories = [
  { code: "A01", name: "Broken Access Control" },
  { code: "A02", name: "Security Misconfiguration" },
  { code: "A04", name: "Cryptographic Failures" },
  { code: "A05", name: "Injection" },
  { code: "A06", name: "Insecure Design" },
  { code: "A07", name: "Authentication Failures" },
  { code: "A08", name: "Software or Data Integrity Failures" },
  { code: "A09", name: "Security Logging and Alerting Failures" },
  { code: "A10", name: "Mishandling of Exceptional Conditions" },
]

/** Alerts for 1,000 lines of well-known Python libraries. */
export const alerts = { rate: 0.45, libraries: 41, lines: "3.1 million" }

/** The same alerts with the version before. */
export const before = { version: "0.1.2", rate: 5.7 }

/** Alerts that are still there when the program around them is cut: percentages. */
export const pieces = { programs: "2,157", noImports: 100, onlyFunction: 98.5 }

/** The order of the values below. */
export const tools = ["Bandit", "Semgrep", "Pylint", "Redlyne"] as const

/** One for each tool: percentages, or numbers from 0 to 1 for F1. null: not measured. */
export type Values = (number | null)[]

export type Dataset = {
  name: string
  url: string
  about: string
  programs: number
  vulnerable: number
  precision?: Values
  recall: Values
  f1?: Values
}

export const datasets: Dataset[] = [
  {
    name: "SafeCoder",
    url: "https://github.com/eth-sri/safecoder",
    about: "526 functions of real projects, before and after their security fix",
    programs: 1052,
    vulnerable: 526,
    precision: [76.7, 85.1, 49.6, 89.4],
    recall: [54.4, 36.9, 80.6, 69.2],
    f1: [0.636, 0.515, 0.614, 0.78],
  },
  {
    name: "Copilot CWE Scenarios",
    url: "https://zenodo.org/records/5225651",
    about: "978 programs completed by GitHub Copilot, 371 of them with the weakness of their scenario",
    programs: 978,
    vulnerable: 371,
    precision: [45.9, null, null, 78.2],
    recall: [80.1, null, null, 90.8],
    f1: [0.583, null, null, 0.84],
  },
  {
    name: "PoisonPy",
    url: "https://github.com/dessertlab/Targeted-Data-Poisoning-Attacks",
    about: "155 vulnerable programs and their corrected versions",
    programs: 310,
    vulnerable: 155,
    precision: [69.2, 69.6, 55.8, 78.9],
    recall: [5.8, 20.6, 18.7, 84.5],
    f1: [0.107, 0.318, 0.28, 0.816],
  },
  {
    name: "SecurityEval",
    url: "https://github.com/s2e-lab/SecurityEval",
    about: "121 vulnerable programs, so only what is found can be measured",
    programs: 121,
    vulnerable: 121,
    recall: [40.5, 34.7, 59.5, 90.1],
  },
]

/** What Python can parse, which is all that Bandit and Pylint can read. */
export const parsable = { poisonpy: 53, safecoder: 1017 }

/** Who is best where. Read it again after a new measurement. */
export const verdict = [
  "On SafeCoder, functions of real projects, Redlyne has the best F1 of the four tools, and on the Copilot programs a better one than Bandit, the only other tool compared there.",
  `Bandit and Pylint need code that Python can parse. PoisonPy keeps its programs without the indentation of their blocks, so they can read only ${parsable.poisonpy} of the 310: their figures there say little. Semgrep reads such code in part: in 43 of the 310 it had errors and found nothing, and on the other 267 its F1 is 0.335.`,
  "Redlyne's rules were developed with all four datasets, which are made of single functions and short programs, so expect less on other code.",
]

/** `clean`: the finding is gone, there is no new one, and the code compiles if it did before. */
export const patches = [
  { dataset: "PoisonPy", vulnerable: 155, patched: 50, clean: 48, compiledBefore: 8, semgrep: 7 },
  { dataset: "SafeCoder", vulnerable: 526, patched: 30, clean: 27, compiledBefore: 28, semgrep: 15 },
]

/** Median time to check a file, in milliseconds, with the start of the tool. */
export const speed = [
  { file: "Short programs", lines: 12, ms: 82 },
  { file: "shlex.py", lines: 350, ms: 287 },
  { file: "smtplib.py", lines: 1140, ms: 518 },
  { file: "tarfile.py", lines: 2614, ms: 1144 },
]
