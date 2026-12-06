import { Mail, MapPin, MessageCircle } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function Contact() {
  const whatsapp = `https://wa.me/${siteData.whatsappNumber}?text=${encodeURIComponent(siteData.whatsappMessage)}`;
  const subject = encodeURIComponent(`Project enquiry - ${siteData.brand}`);
  const body = encodeURIComponent(`Hi ${siteData.brand},\n\nI would like to discuss a website, e-commerce or software project.\n\nBusiness name:\nProject requirements:\nApproximate budget:\nTarget launch date:\n\nThank you.`);
  return (
    <section id="contact" className="section-padding">
      <div className="container-shell">
        <div className="relative overflow-hidden rounded-[32px] border border-sky-300/20 bg-gradient-to-br from-brand-panel via-brand-surface to-brand-header px-6 py-12 sm:px-10 lg:px-16 lg:py-16">
          <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl" />
          <div className="relative grid gap-12 lg:grid-cols-[1fr_.75fr] lg:items-center">
            <div>
              <p className="eyebrow !text-sky-300">HAVE A PROJECT IN MIND?</p>
              <h2 className="mt-5 max-w-2xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Let&apos;s engineer something that moves you forward.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-blue-100/65">
                Tell us what you are building. We&apos;ll learn about your goals and suggest a practical technical approach.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={whatsapp} target="_blank" rel="noreferrer" className="button-primary !bg-white !text-slate-950 hover:!bg-sky-100">
                  Start on WhatsApp <MessageCircle size={17} />
                </a>
                <a href={`mailto:${siteData.email}?subject=${subject}&body=${body}`} className="button-secondary !border-white/20 !text-white hover:!bg-white/10">
                  Send an email <Mail size={17} />
                </a>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/10 p-6 backdrop-blur">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">LET&apos;S CONNECT</p>
              <div className="mt-6 space-y-5">
                <div className="flex gap-3">
                  <Mail className="mt-1 text-sky-300" size={18} />
                  <div>
                    <p className="text-xs text-blue-100/50">Email</p>
                    <a className="mt-1 block text-sm text-white hover:text-sky-300" href={`mailto:${siteData.email}`}>{siteData.email}</a>
                  </div>
                </div>
                <div className="flex gap-3">
                  <MapPin className="mt-1 text-sky-300" size={18} />
                  <div>
                    <p className="text-xs text-blue-100/50">Based in</p>
                    <p className="mt-1 text-sm text-white">Indore, India · Working worldwide</p>
                  </div>
                </div>
                <p className="border-t border-white/10 pt-5 text-xs leading-6 text-blue-100/60">
                  Based in Indore, India. Available for projects worldwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
