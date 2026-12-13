"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { copyText } from "@/lib/clipboard";

export default function CopyButton({
  text,
  label = "Copy",
  successLabel = "Copied!",
  className = "",
  size = "sm",
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const ok = await copyText(text ?? "");
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  const sizeClass =
    size === "sm" ? "px-2.5 py-1.5 text-xs" : "px-3 py-2 text-sm";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`nb-btn ${copied ? "nb-btn-cyan" : ""} ${sizeClass} ${className}`}
      aria-label={copied ? successLabel : label}
    >
      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      <span>{copied ? successLabel : label}</span>
    </button>
  );
}
