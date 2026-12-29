import Image from "next/image";

export function WeddingWatermarkBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 select-none overflow-hidden"
    >
      <Image
        src="/images/branding/wedding-watermark.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center opacity-[0.12] mix-blend-multiply"
      />
    </div>
  );
}
