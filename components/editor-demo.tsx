"use client"

import { useRef, useState } from "react"
import { TriangleAlert } from "lucide-react"

/*
 * What Redlyne answers for this file, word for word: the problems are those of
 * the engine, the texts around them those of the extension (Diagnostics.js and
 * Remediation.js). When the rules change, run the engine again on `before`.
 */
const before = `from flask import Flask, request, make_response

app = Flask(__name__)

@app.route("/hello")
def hello():
    name = request.args.get("name")
    return make_response(f"Hi {name}")`

const after = `from markupsafe import escape
from flask import Flask, request, make_response

app = Flask(__name__)

@app.route("/hello")
def hello():
    name = request.args.get("name")
    return make_response(f"Hi {escape(name)}")`

const line = 8

const problems = [
  { text: "Injection: Value from a request used without a check" },
  {
    text: "Injection: Unescaped variable in f-string passed to make_response (XSS)",
    advice: "put the value through escape(), so that the browser shows it as text (inside a tag or a script, check it, too)",
  },
]

const cwe = {
  name: "CWE-79",
  url: "https://cwe.mitre.org/data/definitions/79.html",
}

type State = "found" | "patched" | "declined"

export function EditorDemo() {
  const [state, setState] = useState<State>("found")
  const notification = useRef<HTMLDivElement>(null)
  const isPatched = state === "patched"

  function answer(next: State) {
    setState(next)
    // The button that was pressed goes away: keep the keyboard in this place.
    notification.current?.focus()
  }
  const code = (isPatched ? after : before).split("\n")

  return (
    <figure className="-mx-3 min-w-0 sm:mx-0">
      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#1f1f1f] text-[#cccccc] shadow-2xl shadow-black">
        {/* Tabs */}
        <div className="flex border-b border-[#2b2b2b] bg-[#181818] text-[13px]">
          <div className="border-r border-t-2 border-r-[#2b2b2b] border-t-[#0078d4] bg-[#1f1f1f] px-4 py-2">
            app.py
          </div>
        </div>

        {/* Code. The height is that of the patched file, which has a line more. */}
        <pre className="h-[calc(9*1.65em+1.5rem)] overflow-x-auto overflow-y-hidden py-3 font-mono text-[11px] leading-[1.65] sm:text-[13px]">
          <code className="block w-max min-w-full">
            {code.map((text, i) => {
              const isNew = isPatched && !before.split("\n").includes(text)
              const isFound = !isPatched && i === line - 1
              const indent = text.length - text.trimStart().length
              return (
                <span
                  key={i}
                  className={`flex pr-2 sm:pr-4 ${isNew ? "bg-[#2ea043]/20" : ""}`}
                >
                  <span
                    className="w-7 shrink-0 select-none pr-3 text-right text-[#6e7681] sm:w-12 sm:pr-4"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <span className="whitespace-pre">
                    {" ".repeat(indent)}
                    <span className={isFound ? "squiggle inline-block" : ""}>
                      <Python code={text.trimStart()} />
                    </span>
                    {"\n"}
                  </span>
                </span>
              )
            })}
          </code>
        </pre>

        {/* Problems panel */}
        <div className="border-t border-[#2b2b2b] bg-[#181818] text-[13px] leading-5">
          <div className="flex items-center gap-2 px-4 pt-3">
            <span className="border-b border-[#0078d4] pb-1">Problems</span>
            {!isPatched && (
              <span className="mb-1 rounded-full bg-[#616161] px-1.5 text-xs leading-4 text-white">
                {problems.length}
              </span>
            )}
          </div>
          <div className="min-h-[9.25rem] px-4 pb-3 pt-2 sm:min-h-[6.5rem]">
            {isPatched ? (
              <p>No problems have been detected in the workspace.</p>
            ) : (
              <ul className="space-y-1.5">
                {problems.map(({ text, advice }) => (
                  <li key={text} className="flex gap-2">
                    <TriangleAlert
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#cca700]"
                      aria-label="Warning"
                    />
                    <span>
                      {text}{" "}
                      <span className="whitespace-nowrap text-[#9d9d9d]">
                        Redlyne(
                        <a
                          href={cwe.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#4daafc] hover:underline"
                        >
                          {cwe.name}
                        </a>
                        ) [Ln {line}, Col 5]
                      </span>
                      {advice && <span className="block">{advice}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Notification */}
          <div className="flex justify-end px-3 pb-3">
            <div
              ref={notification}
              tabIndex={-1}
              className="w-full max-w-md rounded-md border border-[#2b2b2b] bg-[#202020] p-3 shadow-lg shadow-black/50 outline-none"
              aria-live="polite"
            >
              <p>
                🔴 [Redlyne]:{" "}
                {state === "found" && "Do you want to fix the code?"}
                {state === "patched" &&
                  "Code modified — imports inserted at the top of the file"}
                {state === "declined" && "No change has been applied"}
              </p>
              <div className="mt-3 flex items-center justify-between gap-3">
                <span className="text-[#9d9d9d]">
                  Source: Redlyne AI
                </span>
                {state === "found" ? (
                  <span className="flex gap-2">
                    <Choice isMain onClick={() => answer("patched")}>
                      Yes
                    </Choice>
                    <Choice onClick={() => answer("declined")}>No</Choice>
                  </span>
                ) : (
                  <Choice onClick={() => answer("found")}>Start again</Choice>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 px-3 text-sm text-muted-foreground sm:px-0">
        What Redlyne answers for this file. Press Yes to apply its patch.
      </figcaption>
    </figure>
  )
}

function Choice({
  isMain = false,
  onClick,
  children,
}: {
  isMain?: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-9 min-w-14 rounded px-3 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
        isMain ? "bg-[#0078d4] hover:bg-[#026ec1]" : "bg-[#313131] hover:bg-[#3c3c3c]"
      }`}
    >
      {children}
    </button>
  )
}

// Strings, keywords, `def`, what is called or decorates, classes, other names
const tokens =
  /(f?"[^"]*")|\b(from|import|return)\b|\b(def)\b|(@[\w.]+|\b[a-z_]\w*(?=\())|\b([A-Z]\w*)|(\w+)|\W/g

const colors = ["#ce9178", "#c586c0", "#569cd6", "#dcdcaa", "#4ec9b0", "#9cdcfe"]

/** A piece of the example, in the colours of the editor. */
function Python({ code }: { code: string }): React.ReactNode {
  return Array.from(code.matchAll(tokens), ([text, ...kinds], i) => {
    const color = colors[kinds.findIndex(Boolean)]
    if (!color) return text
    if (!text.startsWith('f"')) {
      return (
        <span key={i} style={{ color }}>
          {text}
        </span>
      )
    }
    // The braces of an f-string hold code
    return text.split(/\{(.*?)\}/).map((part, j) => (
      <span key={`${i}-${j}`} style={{ color }}>
        {j % 2 ? (
          <span style={{ color: "#569cd6" }}>
            {"{"}
            <Python code={part} />
            {"}"}
          </span>
        ) : (
          part
        )}
      </span>
    ))
  })
}
