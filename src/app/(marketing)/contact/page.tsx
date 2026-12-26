import { PageHero } from "@/components/layout/page-hero";
import { ContactForm } from "@/components/sections/contact/contact-form";
import { ContactInfo } from "@/components/sections/contact/contact-info";
import { Container } from "@/components/shared/container";
import { SocialLinks } from "@/components/shared/social-links";

export const metadata = {
  title: "Contact",
  description: "Get in touch with the House of BHULLEA. We'd love to hear from you.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Get in Touch"
        lines={["We’d love to hear from you."]}
        image="/images/contact/hero.png"
        alt="Sunset over mountains seen through carved arches"
      />
      <section className="bg-cream py-12 md:py-16">
        <Container className="grid max-w-5xl gap-12 md:grid-cols-2 md:gap-0">
          <div className="md:border-r md:border-charcoal/10 md:pr-10">
            <ContactInfo />
          </div>
          <div className="md:pl-10">
            <h2 className="mb-5 text-2xl font-semibold">Send Us a Message</h2>
            <ContactForm />
            <div className="mt-10 border-t border-charcoal/10 pt-8">
              <h2 className="text-2xl font-semibold">Follow Us</h2>
              <SocialLinks className="mt-3 -ml-2" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
