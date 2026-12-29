"use client";

import { Button } from "@/components/ui/button";

export default function LocaleError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-20 text-center">
      <h1 className="font-display text-3xl font-bold text-plum-900">
        ஏதோ பிழை ஏற்பட்டது / Something went wrong
      </h1>
      <p className="mt-3 text-base text-ink-700">
        பக்கத்தை மீண்டும் ஏற்ற முயற்சிக்கவும். / Please try reloading the page.
      </p>
      <div className="mt-6">
        <Button variant="primary" size="md" onClick={reset}>
          மீண்டும் முயற்சிக்கவும் / Try again
        </Button>
      </div>
    </div>
  );
}
