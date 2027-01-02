"use client";

import * as React from "react";
import Image from "next/image";
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Utensils,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
// import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { brochureMeta, eventBrochures } from "@/content/event-brochures";
import { siteConfig } from "@/content/site-config";
import type { EventCategoryId } from "@/types/event";
import type { Locale } from "@/types/hall";

export interface EventBrochureDialogProps {
  eventId: EventCategoryId | null;
  locale: Locale;
  onClose: () => void;
  onContactEvent: (eventId: EventCategoryId) => void;
}

/*
function buildWhatsAppShareText(eventId: EventCategoryId, pageUrl: string): string {
  const data = eventBrochures[eventId];
  const topServices = data.hallServices.slice(0, 4).map((s) => `• ${s}`).join("\n");
  return [
    `NK Function Hall (யாழ்ப்பாணம்) - ${data.documentTitleTa}`,
    data.durationNote,
    "",
    "முக்கிய மண்டப சேவைகள்:",
    topServices,
    "",
    `தொடர்புக்கு: Office ${brochureMeta.officePhone} | Hotline ${brochureMeta.hotlinePhone}`,
    `முழு விவரங்கள் & உணவுப்பட்டியல்: ${pageUrl}`,
  ].join("\n");
}
*/

export function EventBrochureDialog({
  eventId,
  locale,
  onClose,
  onContactEvent,
}: EventBrochureDialogProps) {
  const brochureRef = React.useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = React.useState(false);

  if (!eventId) return null;

  const brochure = eventBrochures[eventId];
  const title =
    locale === "ta"
      ? `${brochure.documentTitleTa} விவரப் படிவம்`
      : `${brochure.documentTitleEn} Brochure`;

  const hasBothItemBoxes = Boolean(brochure.providedAtHall && brochure.itemsToBring);

  /**
   * Direct client-side PDF download (NO print dialog!).
   * Captures each semantic block at 2x resolution via html-to-image (preserving
   * crisp native Tamil Unicode shaping) and packs them onto A4 pages with zero
   * awkward blank gaps or split blocks.
   */
  async function handleDownloadPdf() {
    if (!eventId || !brochureRef.current || isDownloading) return;

    setIsDownloading(true);
    try {
      const [{ toPng }, { jsPDF }] = await Promise.all([
        import("html-to-image"),
        import("jspdf"),
      ]);

      const blocks = Array.from(
        brochureRef.current.querySelectorAll<HTMLElement>("[data-pdf-block='true']"),
      );

      if (blocks.length === 0) return;

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
        compress: true,
      });

      const pageWidthMm = 210;
      const pageHeightMm = 297;
      const marginX = 11;
      const marginY = 11;
      const contentWidthMm = pageWidthMm - marginX * 2;
      const maxY = pageHeightMm - marginY;
      const blockGapMm = 2.8;

      // Capture all blocks first so we know exact heights and can distribute cleanly with zero empty gaps
      const renderedBlocks: Array<{ dataUrl: string; heightMm: number }> = [];
      for (const block of blocks) {
        const rect = block.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;
        const dataUrl = await toPng(block, {
          pixelRatio: 2,
          backgroundColor: "#ffffff",
          cacheBust: true,
        });
        const heightMm = (rect.height / rect.width) * contentWidthMm;
        renderedBlocks.push({ dataUrl, heightMm });
      }

      // Compute balanced pages without leaving big empty holes at bottom of any page
      const usableHeight = maxY - marginY;
      const totalRawHeight =
        renderedBlocks.reduce((sum, b) => sum + b.heightMm, 0) +
        Math.max(0, renderedBlocks.length - 1) * blockGapMm;

      // If total height is just slightly over 1 page or 2 pages, gently scale down (min 0.86) to eliminate orphan tail pages
      const targetPages = totalRawHeight <= usableHeight * 1.16 ? 1 : Math.ceil(totalRawHeight / (usableHeight * 1.08));
      const scaleFactor = Math.min(1, Math.max(0.84, (targetPages * usableHeight) / totalRawHeight));
      const drawWidthMm = contentWidthMm * scaleFactor;
      const drawX = marginX + (contentWidthMm - drawWidthMm) / 2;

      let cursorY = marginY;

      for (const item of renderedBlocks) {
        const drawHeightMm = Math.min(item.heightMm * scaleFactor, usableHeight);

        if (cursorY > marginY && cursorY + drawHeightMm > maxY + 0.5) {
          pdf.addPage();
          cursorY = marginY;
        }

        pdf.addImage(item.dataUrl, "PNG", drawX, cursorY, drawWidthMm, drawHeightMm, undefined, "FAST");
        cursorY += drawHeightMm + blockGapMm * scaleFactor;
      }

      const totalPages = pdf.getNumberOfPages();
      for (let pageIndex = 1; pageIndex <= totalPages; pageIndex += 1) {
        pdf.setPage(pageIndex);
        pdf.setDrawColor(230, 218, 200);
        pdf.setLineWidth(0.35);
        pdf.roundedRect(7, 7, 196, 282, 2.5, 2.5);
        pdf.setFontSize(8.5);
        pdf.setTextColor(125, 110, 118);
        pdf.text(`${pageIndex} / ${totalPages}`, pageWidthMm - 10, pageHeightMm - 3.5, {
          align: "right",
        });
      }

      pdf.save(`NK-Function-Hall-${eventId}.pdf`);
    } catch {
      // Fallback: keep UI responsive even if an image fails to encode
    } finally {
      setIsDownloading(false);
    }
  }

  /*
  function handleShareWhatsApp() {
    if (!eventId) return;
    const shareText = buildWhatsAppShareText(eventId, window.location.href);
    const url = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }
  */

  const stickyActionBar = (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-gold-500/30 bg-ivory-100 p-2.5">
      <div className="flex flex-wrap gap-2">
        <Button
          variant="primary"
          size="sm"
          onClick={handleDownloadPdf}
          disabled={isDownloading}
        >
          {isDownloading ? (
            <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
          ) : (
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <span>
            {isDownloading
              ? locale === "ta"
                ? "PDF தயாராகிறது..."
                : "Generating PDF..."
              : locale === "ta"
                ? "PDF பதிவிறக்கம்"
                : "Download PDF"}
          </span>
        </Button>
        {/* <Button variant="outline" size="sm" onClick={handleShareWhatsApp}>
          <WhatsAppIcon className="h-4 w-4 shrink-0 text-emerald-700" />
          <span>{locale === "ta" ? "WhatsApp-ல் பகிர்" : "Share on WhatsApp"}</span>
        </Button> */}
      </div>

      <Button
        variant="secondary"
        size="sm"
        onClick={() => {
          onClose();
          onContactEvent(eventId);
        }}
      >
        <span>{locale === "ta" ? "தொடர்பு கொள்ளவும்" : "Contact Us"}</span>
      </Button>
    </div>
  );

  return (
    <Dialog
      open={Boolean(eventId)}
      onClose={onClose}
      title={title}
      closeLabel={locale === "ta" ? "மூடு" : "Close"}
      stickyHeaderExtra={stickyActionBar}
      maxWidthClass="max-w-4xl"
    >
      {/* Reusable A4 PDF Brochure Card */}
      <div
        ref={brochureRef}
        lang="ta"
        className="overflow-hidden rounded-2xl border-2 border-gold-500/45 bg-white shadow-sm"
      >
        {/* Block 1: Document Letterhead + Event Banner */}
        <div data-pdf-block="true" className="bg-white">
          <div className="flex flex-col gap-4 border-b-2 border-plum-800 bg-ivory-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div className="flex items-center gap-3">
              <Image
                src={siteConfig.brand.logoSrc}
                alt="NK Function Hall"
                width={220}
                height={52}
                unoptimized
                className="h-14 w-auto"
              />
            </div>
            <div className="space-y-0.5 text-xs text-ink-700 sm:text-right">
              <p className="font-semibold text-plum-900">
                {brochureMeta.since} • {brochureMeta.motto}
              </p>
              <p className="flex items-center gap-1.5 sm:justify-end">
                <Phone className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                <span>
                  Office: {brochureMeta.officePhone} | Hotline: {brochureMeta.hotlinePhone}
                </span>
              </p>
              <p className="flex items-center gap-1.5 sm:justify-end">
                <Mail className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                <span>{brochureMeta.email}</span>
              </p>
            </div>
          </div>

          <div className="bg-plum-900 px-5 py-4 text-center text-ivory-50 sm:px-7">
            <h3 className="font-display text-xl font-bold sm:text-2xl">
              {brochure.documentTitleTa}
            </h3>
            <p className="mt-1 text-xs text-gold-200 sm:text-sm">{brochure.durationNote}</p>
          </div>
        </div>

        {/* Dynamic Event Body */}
        <div className="space-y-5 p-5 sm:p-7">
          {/* Block 2: Hall Services */}
          <section data-pdf-block="true" className="bg-white py-1">
            <h4 className="border-b border-ivory-300 pb-2 font-display text-lg font-bold text-plum-900">
              மண்டப சேவைகள்
            </h4>
            <ul className="mt-3 grid gap-2 text-sm text-ink-800 sm:grid-cols-2">
              {brochure.hallServices.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Block 3: Provided at hall / Items to bring (Full-width when only one exists!) */}
          {brochure.providedAtHall || brochure.itemsToBring ? (
            <div
              data-pdf-block="true"
              className={hasBothItemBoxes ? "grid gap-4 bg-white py-1 md:grid-cols-2" : "w-full bg-white py-1"}
            >
              {brochure.providedAtHall ? (
                <section className="rounded-xl border border-ivory-300 bg-ivory-50 p-4">
                  <h4 className="font-display text-base font-bold text-plum-900">
                    {brochure.providedAtHall.title}
                  </h4>
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-ink-700">
                    {brochure.providedAtHall.items.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </section>
              ) : null}

              {brochure.itemsToBring ? (
                <section className="rounded-xl border border-ivory-300 bg-ivory-50 p-4">
                  <h4 className="font-display text-base font-bold text-plum-900">
                    {brochure.itemsToBring.title}
                  </h4>
                  <ul
                    className={[
                      "mt-2.5 list-disc pl-5 text-sm text-ink-700 space-y-1.5",
                      !hasBothItemBoxes && brochure.itemsToBring.items.length >= 4
                        ? "sm:columns-2 sm:gap-x-8"
                        : "",
                    ].join(" ")}
                  >
                    {brochure.itemsToBring.items.map((item, idx) => (
                      <li key={idx} className="break-inside-avoid">{item}</li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </div>
          ) : null}

          {/* Block 4+: Food Menu (2-column compact main menu so it fits right on Page 1 with zero empty gap!) */}
          <section className="space-y-3">
            {brochure.menuSections[0] ? (
              <div data-pdf-block="true" className="space-y-2.5 bg-white">
                <div className="flex items-center gap-2 border-b border-ivory-300 pb-1.5">
                  <Utensils className="h-4 w-4 text-gold-600" aria-hidden="true" />
                  <h4 className="font-display text-lg font-bold text-plum-900">உணவுப்பட்டியல்</h4>
                </div>
                <div className="rounded-xl border border-ivory-300 bg-ivory-50 p-3.5">
                  <h5 className="text-sm font-bold text-gold-600">
                    {brochure.menuSections[0].title}
                  </h5>
                  <ul
                    className={[
                      "mt-2 list-disc space-y-1 pl-5 text-xs leading-relaxed text-ink-700 sm:text-sm",
                      brochure.menuSections[0].items.length >= 6
                        ? "sm:columns-2 sm:gap-x-6"
                        : "",
                    ].join(" ")}
                  >
                    {brochure.menuSections[0].items.map((item, itemIdx) => (
                      <li key={itemIdx} className="break-inside-avoid">{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}

            {brochure.menuSections.length > 1 ? (
              <div
                data-pdf-block={brochure.menuSections.length === 3 ? "true" : undefined}
                className={
                  brochure.menuSections.length === 3
                    ? "grid gap-3 bg-white md:grid-cols-2"
                    : "space-y-3 bg-white"
                }
              >
                {brochure.menuSections.slice(1).map((menuSec, idx) => (
                  <div
                    key={idx}
                    data-pdf-block={brochure.menuSections.length !== 3 ? "true" : undefined}
                    className="rounded-xl border border-ivory-300 bg-ivory-50 p-3.5"
                  >
                    <h5 className="text-sm font-bold text-gold-600">{menuSec.title}</h5>
                    <ul
                      className={[
                        "mt-2 list-disc space-y-1 pl-5 text-xs leading-relaxed text-ink-700 sm:text-sm",
                        menuSec.items.length >= 6
                          ? "sm:columns-2 sm:gap-x-6"
                          : "",
                      ].join(" ")}
                    >
                      {menuSec.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="break-inside-avoid">{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : null}
          </section>

          {/* Guidelines & Rules (2-column compact so zero awkward PDF gaps) */}
          <section data-pdf-block="true" className="bg-white py-1">
            <h4 className="border-b border-ivory-300 pb-1.5 font-display text-lg font-bold text-plum-900">
              மண்டப நிபந்தனைகள் &amp; வழிகாட்டுதல்கள்
            </h4>
            <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-ink-700 sm:columns-2 sm:gap-x-6 sm:text-sm">
              {brochure.guidelines.map((rule, idx) => (
                <li key={idx} className="break-inside-avoid">{rule}</li>
              ))}
            </ul>
          </section>

          {/* Priest Guidelines (Tamil Wedding Specific — 2-column side-by-side) */}
          {brochure.priestGuidelines ? (
            <section
              data-pdf-block="true"
              className="rounded-xl border border-plum-800/20 bg-plum-50/60 p-4"
            >
              <h4 className="font-display text-lg font-bold text-plum-900">
                குருக்கள் கூட்டிவரின் கடைப்பிடிக்க வேண்டியவை
              </h4>
              <div className="mt-2.5 grid gap-4 md:grid-cols-2">
                {brochure.priestGuidelines.map((pg, idx) => (
                  <div key={idx}>
                    <h5 className="text-sm font-bold text-gold-600">{pg.title}</h5>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-ink-700 sm:text-sm">
                      {pg.items.map((line, lineIdx) => (
                        <li key={lineIdx}>{line}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {/* Prohibited Items Notice + Document Footer */}
          <div data-pdf-block="true" className="space-y-4 bg-white pt-1">
            <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-900">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
              <p>{brochure.prohibitedNotice}</p>
            </div>

            <div className="rounded-xl border border-ivory-300 bg-ivory-50 px-5 py-4 text-xs text-ink-600">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                <p className="flex shrink-0 items-center gap-1.5 font-semibold text-plum-900 sm:whitespace-nowrap">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-600" aria-hidden="true" />
                  <span>
                    NK Function Hall,{" "}
                    {locale === "ta" ? brochureMeta.locationTa : brochureMeta.locationEn}
                  </span>
                </p>
                <p className="sm:text-right">
                  {locale === "ta" ? brochureMeta.priceDisclaimerTa : brochureMeta.priceDisclaimerEn}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Dialog>
  );
}
