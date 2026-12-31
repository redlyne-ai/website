"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"

/** A command, with a button that copies it. */
export function CopyCommand({ command }: { command: string }) {
  const [isCopied, setIsCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(command)
    } catch {
      return // (the browser doesn't allow it: the text can still be selected)
    }
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
  }

  return (
    <div className="mt-3 flex items-start gap-2 rounded-lg border border-border bg-background p-3">
      <code className="min-w-0 flex-1 self-center break-words font-mono text-[13px] leading-relaxed text-foreground">
        {command}
      </code>
      <button
        type="button"
        onClick={copy}
        aria-label={isCopied ? "Copied" : "Copy the command"}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
      >
        {isCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      </button>
    </div>
  )
}
