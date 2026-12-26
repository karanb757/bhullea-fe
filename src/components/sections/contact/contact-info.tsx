import { MapPin } from "lucide-react";
import { contactChannels } from "@/data/contact";

export function ContactInfo() {
  return (
    <>
      <ul className="space-y-7">
        {contactChannels.map(({ label, email, icon: Icon }) => (
          <li key={label} className="flex items-center gap-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-charcoal/10">
              <Icon className="h-5 w-5" strokeWidth={1.25} aria-hidden />
            </span>
            <div className="text-lg leading-snug">
              <h2 className="font-semibold">{label}</h2>
              <a href={`mailto:${email}`} className="transition hover:text-gold-dark">
                {email}
              </a>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-12 border-t border-charcoal/10 pt-8">
        <h2 className="text-2xl font-semibold">Our Office</h2>
        <div className="mt-4 flex items-start gap-5">
          <MapPin className="h-6 w-6 shrink-0" aria-hidden />
          <p className="text-lg leading-snug">
            BHULLEA Group Private Limited
            <br />
            [Registered / Corporate Address]
            <br />
            India
          </p>
        </div>
      </div>
    </>
  );
}
