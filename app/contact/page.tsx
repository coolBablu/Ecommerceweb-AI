import { SectionHeading } from "@/components/sections/section-heading";
import { Clock3, Mail, MapPin, PhoneCall, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="section-shell py-10">
      <SectionHeading
        eyebrow="Contact"
        title="Let's make your shopping journey effortless"
        description="Share your question and our team will get back within 24 hours."
      />
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="space-y-4 rounded-2xl border border-black/10 bg-white p-6 shadow-lg shadow-black/5">
          <h2 className="text-2xl font-black text-foreground">Contact details</h2>
          <p className="text-sm text-muted">
            Reach us for orders, returns, product recommendations, and gifting help.
          </p>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3 rounded-xl bg-black/[0.03] p-3">
              <Mail className="mt-0.5 size-4 text-forestGreen" />
              <div>
                <p className="font-semibold text-foreground">Support Email</p>
                <p className="text-muted">support@kiddynest.com</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl bg-black/[0.03] p-3">
              <PhoneCall className="mt-0.5 size-4 text-forestGreen" />
              <div>
                <p className="font-semibold text-foreground">Phone</p>
                <p className="text-muted">+91 98765 43210</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl bg-black/[0.03] p-3">
              <Clock3 className="mt-0.5 size-4 text-forestGreen" />
              <div>
                <p className="font-semibold text-foreground">Working Hours</p>
                <p className="text-muted">Mon - Sat, 9:00 AM - 7:00 PM</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl bg-black/[0.03] p-3">
              <MapPin className="mt-0.5 size-4 text-forestGreen" />
              <div>
                <p className="font-semibold text-foreground">Studio Address</p>
                <p className="text-muted">KiddyNest HQ, Bengaluru, India</p>
              </div>
            </div>
          </div>
        </section>

        <form className="grid gap-4 rounded-2xl border border-black/10 bg-white p-6 shadow-lg shadow-black/5 md:grid-cols-2">
          <input className="rounded-xl border border-black/15 px-4 py-3 outline-none ring-forestGreen focus:ring-2" placeholder="Your name" />
          <input className="rounded-xl border border-black/15 px-4 py-3 outline-none ring-forestGreen focus:ring-2" placeholder="Email address" />
          <input className="rounded-xl border border-black/15 px-4 py-3 outline-none ring-forestGreen focus:ring-2 md:col-span-2" placeholder="Subject" />
          <textarea
            className="min-h-40 rounded-xl border border-black/15 px-4 py-3 outline-none ring-forestGreen focus:ring-2 md:col-span-2"
            placeholder="How can we help you?"
          />
          <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-forestGreen px-5 py-3 font-bold text-white md:col-span-2">
            <Send className="size-4" />
            Send message
          </button>
        </form>
      </div>
    </div>
  );
}
