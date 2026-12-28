import Link from "next/link";
import { getButtonClasses } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-sm font-semibold uppercase text-gold-600">404</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-plum-900">
        பக்கம் கிடைக்கவில்லை / Page not found
      </h1>
      <p className="mt-3 text-base text-ink-700">
        நீங்கள் தேடிய பக்கம் இல்லை. முகப்புப் பக்கத்திற்குத் திரும்பவும்.
      </p>
      <div className="mt-6 flex gap-3">
        <Link href="/ta" className={getButtonClasses("primary", "md")}>
          தமிழ் முகப்பு
        </Link>
        <Link href="/en" className={getButtonClasses("outline", "md")}>
          English Home
        </Link>
      </div>
    </div>
  );
}
