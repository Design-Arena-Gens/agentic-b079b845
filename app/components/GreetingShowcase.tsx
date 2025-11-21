"use client";

import { useMemo, useState } from "react";

const greetings = [
  "أهلاً وسهلاً",
  "مرحبا بك",
  "يا هلا",
  "نورت المكان",
  "تشرفنا بحضورك"
];

export function GreetingShowcase() {
  const [index, setIndex] = useState(0);

  const phrase = useMemo(() => greetings[index], [index]);

  const handleNext = () => {
    setIndex((current) => (current + 1) % greetings.length);
  };

  return (
    <div className="flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
      <p className="text-sm text-slate-200/80">اضغط لاكتشاف تحية جديدة</p>
      <button
        type="button"
        onClick={handleNext}
        className="rounded-full bg-primary px-6 py-2 text-lg font-semibold shadow-lg transition hover:bg-primary-dark"
      >
        {phrase}
      </button>
    </div>
  );
}
