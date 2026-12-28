"use client";

import * as React from "react";
import { AlertCircle, Check, Copy, ExternalLink } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { Button, getButtonClasses } from "@/components/ui/button";
import type { Dictionary } from "@/lib/i18n";

export interface WhatsAppHandoffProps {
  message: string;
  whatsappUrl: string | null;
  labels: Dictionary["enquiryForm"];
}

export function WhatsAppHandoff({
  message,
  whatsappUrl,
  labels,
}: WhatsAppHandoffProps) {
  const [copied, setCopied] = React.useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="mt-6 rounded-xl border border-gold-500/45 bg-gold-100/60 p-5 text-ink-900"
    >
      <div className="flex items-start gap-3">
        {whatsappUrl ? (
          <WhatsAppIcon className="mt-0.5 h-5 w-5 shrink-0 text-plum-800" />
        ) : (
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
        )}
        <div className="space-y-1.5">
          <h3 className="font-semibold text-plum-900">
            {whatsappUrl ? labels.whatsappHandoffTitle : labels.whatsappUnavailableTitle}
          </h3>
          <p className="text-sm leading-relaxed text-ink-700">
            {whatsappUrl ? labels.whatsappHandoffBody : labels.whatsappUnavailableBody}
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-ivory-300 bg-ivory-50 p-3.5">
        <p className="mb-2 text-xs font-semibold uppercase text-ink-500">
          {labels.previewHeading}
        </p>
        <pre
          lang="ta"
          className="whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-ink-900"
        >
          {message}
        </pre>
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={getButtonClasses("primary", "sm")}
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span>{labels.retryWhatsApp}</span>
          </a>
        ) : null}
        <Button variant="outline" size="sm" onClick={handleCopy}>
          {copied ? (
            <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{copied ? labels.copiedMessage : labels.copyMessage}</span>
        </Button>
      </div>
    </div>
  );
}
