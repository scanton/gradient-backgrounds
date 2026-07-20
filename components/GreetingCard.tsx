export default function GreetingCard() {
  return (
    <div className="relative w-[290px] max-w-[80%] rounded-2xl bg-white/95 px-8 py-9 text-center shadow-[0_24px_60px_-12px_rgba(0,0,0,0.35)] backdrop-blur-sm">
      <div className="mb-3 text-3xl">🎂</div>
      <h2 className="font-serif text-2xl font-semibold tracking-tight text-neutral-800">
        Happy Birthday, Alex!
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-neutral-500">
        Wishing you a year full of small joys, big laughs, and cake for breakfast.
      </p>
      <p className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-neutral-400">
        With love · The Team
      </p>
    </div>
  );
}
