import { whyChooseUs } from "@/lib/landingData";

export default function WhyChooseUs() {
  return (
    <section id="tentang" className="bg-white pb-16 pt-16 sm:pb-20 sm:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <h2 className="text-3xl font-extrabold uppercase tracking-tight text-slate-900 sm:text-4xl lg:text-[42px]">
            WHY AS.TOUR?
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Kami menyiapkan setiap detail perjalanan agar Anda bisa fokus menikmati momen bersama
            orang tersayang.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {whyChooseUs.map(({ number, title, text }) => (
            <li
              key={number}
              className="flex h-full flex-col bg-navy-800 p-6 shadow-md transition duration-200 hover:-translate-y-1 hover:bg-navy-900 hover:shadow-xl sm:p-7 lg:p-8"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ocean-600 text-lg font-extrabold text-white shadow-sm sm:h-13 sm:w-13 sm:text-xl">
                  {number}
                </span>
                <h3 className="text-base font-extrabold uppercase leading-snug tracking-wide text-white sm:text-lg">
                  {title}
                </h3>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-slate-200 sm:mt-6">
                {text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
