import { GreetingShowcase } from "./components/GreetingShowcase";

const highlights = [
  {
    title: "دفء الترحيب",
    description: "نستقبلك بكلمات نابضة بالود والاحترام لتشعر بأنك بين أهلك."
  },
  {
    title: "لغة عربية عصرية",
    description: "مزيج من الأصالة والحداثة يصنع تجربة رقمية راقية."
  },
  {
    title: "تجربة غامرة",
    description: "تصميم بصري أنيق يحيطك بالألوان والضوء ليناسب لحظة الترحيب."
  }
];

export default function Page() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-12 px-6 py-24">
      <section className="flex flex-col gap-8 text-center">
        <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm text-slate-100/90">
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
          حيّاك الله!
        </span>
        <h1 className="text-5xl font-black tracking-tight text-white sm:text-6xl">
          أهلاً بك في مساحةٍ مخصصة لروعة اللقاء الأول
        </h1>
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-200/80">
          صنعنا هذه الصفحة لنحتفي بلحظة الترحيب الأولى، ونريك كيف يمكن للغة العربية أن تجمع بين الدفء والرقي عبر تجربة رقمية أنيقة وسلسة.
        </p>
      </section>

      <section className="grid gap-6 text-right sm:grid-cols-3">
        {highlights.map((item) => (
          <article
            key={item.title}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-blue-900/20 backdrop-blur"
          >
            <h2 className="mb-3 text-xl font-semibold text-white">{item.title}</h2>
            <p className="text-sm leading-relaxed text-slate-200/75">{item.description}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-10 md:grid-cols-[1.5fr_1fr] md:items-center">
        <div className="flex flex-col gap-4 text-right">
          <h2 className="text-3xl font-bold text-white">مساحتك التفاعلية</h2>
          <p className="text-base leading-relaxed text-slate-200/80">
            اختر التحية التي تناسب لحظتك، وغيّرها بضغطة واحدة. الكلمات الجميلة تصنع تأثيراً دائماً، ولذا وفّرنا لك باقة منتقاة بعناية من عبارات الترحيب العربية الشائعة.
          </p>
          <p className="text-sm text-slate-200/60">
            يعرض الزر تحيات مختلفة كلما ضغطت عليه. جرّبها كلها وشاركنا تحيتك المفضلة.
          </p>
        </div>
        <GreetingShowcase />
      </section>

      <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-10 text-right shadow-lg shadow-blue-900/40">
        <h2 className="mb-4 text-2xl font-semibold text-white">تواصل</h2>
        <p className="text-base text-slate-200/75">
          هذه مجرد بداية. يمكن تحويل هذا الطابع الترحيبي إلى صفحات هبوط، مواقع شخصية، أو تجارب تفاعلية كاملة. شاركنا رؤيتك لنبنيها معاً.
        </p>
      </section>
    </main>
  );
}
