import SectionHeading from "./SectionHeading";
import { processSteps } from "@/data/siteData";

export default function Process() {
  return (
    <section id="process" className="section-padding bg-brand-surface">
      <div className="container-shell">
        <SectionHeading
          eyebrow="HOW WE WORK"
          title="A clear process. No unnecessary complexity."
          description="You stay in the loop at every stage, from the first conversation to launch day."
          centered
        />
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <div key={step.number} className="relative border-t border-sky-400/30 pt-6">
              <span className="font-display text-4xl font-bold tracking-tight text-sky-400/70">{step.number}</span>
              <h3 className="mt-5 font-display text-xl font-bold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
