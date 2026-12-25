import { ContactForm } from "@/components/ContactForm";
import { LocalizedText } from "@/components/LocalizedText";
import { SectionHeader } from "@/components/SectionHeader";
import { englishProfile } from "@/data/english";
import { profile } from "@/data/profile";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("Contact", `Contact ${profile.name} by email, LinkedIn, or the contact form.`);

export default function ContactPage() {
  return (
    <div className="container-content py-16 sm:py-20 lg:py-24">
      <SectionHeader
        level="h1"
        eyebrow={<LocalizedText en="Get in touch" id="Hubungi saya" />}
        title={<LocalizedText en="Let's connect" id="Mari terhubung" />}
        description={<LocalizedText en="Have an opportunity, project, or question? Send a message through the form or email me directly." id="Punya peluang, project, atau pertanyaan? Kirim pesan melalui formulir atau email langsung." />}
      />
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <div>
          <div data-reveal className="border-t border-border pt-5">
            <h2 className="text-xl font-medium"><LocalizedText en="Public contact" id="Kontak publik" /></h2>
            <dl className="mt-5 space-y-5">
              <div>
                <dt className="text-sm font-semibold text-text-secondary">Email</dt>
                <dd className="mt-1 break-words"><a className="focus-ring rounded-sm text-primary hover:text-primary-hover" href={`mailto:${profile.email}`}>{profile.email}</a></dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-text-secondary">LinkedIn</dt>
                <dd className="mt-1">
                  {profile.linkedInUrl ? <a className="focus-ring rounded-sm text-primary hover:text-primary-hover" href={profile.linkedInUrl} target="_blank" rel="noreferrer">linkedin.com/in/ariyantosani</a> : <span>Placeholder</span>}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-text-secondary">GitHub</dt>
                <dd className="mt-1 text-text-secondary">{profile.githubUrl ? <a className="focus-ring rounded-sm text-primary" href={profile.githubUrl} target="_blank" rel="noreferrer"><LocalizedText en="GitHub profile" id="Profil GitHub" /></a> : <LocalizedText en="Link not added (placeholder)" id="Tautan belum ditambahkan (placeholder)" />}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-text-secondary"><LocalizedText en="Location" id="Lokasi" /></dt>
                <dd className="mt-1"><LocalizedText en={englishProfile.location} id={profile.location} /></dd>
              </div>
            </dl>
          </div>
          <div data-reveal className="mt-8 border-t border-border pt-5">
            <h2 className="font-medium text-text-primary"><LocalizedText en="Availability" id="Ketersediaan" /></h2>
            <p className="mt-2 text-sm text-text-secondary"><LocalizedText en={englishProfile.availability} id={profile.availability} /></p>
          </div>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
