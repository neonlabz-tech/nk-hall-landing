export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="space-y-6 animate-pulse">
        <div className="h-10 w-2/3 rounded-xl bg-ivory-300" />
        <div className="h-5 w-1/2 rounded-lg bg-ivory-200" />
        <div className="grid gap-6 pt-6 md:grid-cols-2">
          <div className="h-64 rounded-2xl bg-ivory-200" />
          <div className="h-64 rounded-2xl bg-ivory-200" />
        </div>
      </div>
    </div>
  );
}
