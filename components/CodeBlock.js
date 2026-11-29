"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy, Download, FileCode } from "lucide-react";

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    // Fallback for browsers / contexts without the Clipboard API
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (err) {
      return false;
    }
  }
}

/**
 * Shows text (code / output) with line numbers, a Copy button and optional Download.
 * When `shortcut` is true, pressing Ctrl + Alt (or Ctrl + Alt + C) copies the whole text.
 */
export default function CodeBlock({ title, text, downloadHref, downloadName, shortcut = false }) {
  const code = text.replace(/\s+$/, "");
  const lines = code.split("\n");
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  const handleCopy = useCallback(async () => {
    const ok = await copyText(code);
    if (ok) {
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    }
  }, [code]);

  useEffect(() => {
    if (!shortcut) return;
    const onKey = (e) => {
      if (e.repeat) return;
      const ctrlAlt = (e.key === "Alt" && e.ctrlKey) || (e.key === "Control" && e.altKey);
      const ctrlAltC = e.ctrlKey && e.altKey && e.code === "KeyC";
      if (ctrlAlt || ctrlAltC) {
        e.preventDefault();
        handleCopy();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shortcut, handleCopy]);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <section className="code-card">
      <div className="code-head">
        <span className="code-title">
          <FileCode size={16} /> {title}
        </span>
        <div className="code-actions">
          <button type="button" className="code-btn" onClick={handleCopy}>
            {copied ? <Check size={15} /> : <Copy size={15} />}
            {copied ? "Copied!" : "Copy"}
          </button>
          {downloadHref && (
            <a className="code-btn" href={downloadHref} download={downloadName}>
              <Download size={15} /> Download
            </a>
          )}
        </div>
      </div>
      <div className="code-body">
        <pre className="gutter" aria-hidden="true">
          {lines.map((_, i) => i + 1).join("\n")}
        </pre>
        <pre className="code-pre">
          <code>{code}</code>
        </pre>
      </div>
      {copied && (
        <div className="toast" role="status">
          Copied to clipboard
        </div>
      )}
    </section>
  );
}
