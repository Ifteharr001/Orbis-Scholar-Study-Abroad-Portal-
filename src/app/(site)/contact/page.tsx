import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Facebook, Instagram, Linkedin, Mail, MapPin, MessageCircle, Music2, Twitter, Youtube, type LucideIcon } from "lucide-react";
import RedditIcon from "@/app/components/social/RedditIcon";

type ContactMethod = {
  label?: string;
  value: string;
  href: string;
  icon: LucideIcon;
};

type Office = {
  name: string;
  address: string;
  contacts: ContactMethod[];
  featured?: boolean;
};

const offices: Office[] = [
  {
    name: "Head Office",
    address: "Room 602, Angli Building, Lane 697, Guangfulin Road, Songjiang District, Shanghai, China",
    contacts: [
      { label: "WhatsApp", value: "+86 131 2213 3712", href: "https://wa.me/8613122133712", icon: MessageCircle },
      { value: "support@orbitscholar.com", href: "mailto:support@orbitscholar.com", icon: Mail },
    ],
    featured: true,
  },
  {
    name: "OrbiScholar Rajshahi",
    address: "Swapnochura Plaza (2nd Floor), Kadirgonj, Rajshahi",
    contacts: [
      { label: "WhatsApp", value: "01324-161668", href: "https://wa.me/8801324161668", icon: MessageCircle },
      { label: "WhatsApp", value: "01324-161736", href: "https://wa.me/8801324161736", icon: MessageCircle },
    ],
  },
  {
    name: "OrbiScholar Dhaka",
    address: "5th Floor, 1054 Tangail Tower (Metro Pillar: 295–296), Shewrapara, Begum Rokeya Sharani, Mirpur-1216, Dhaka",
    contacts: [
      { label: "WhatsApp", value: "01324-161661", href: "https://wa.me/8801324161661", icon: MessageCircle },
    ],
  },
  {
    name: "OrbiScholar Chattogram",
    address: "Chawkbazar, College Road, Near Chittagong College, Chattogram",
    contacts: [{ label: "WhatsApp", value: "01760-223344", href: "https://wa.me/8801760223344", icon: MessageCircle }],
  },
  {
    name: "Pakistan Address",
    address: "Chak No. 229/RB, Makkuana, Tehsil Jaranwala, District Faisalabad, Punjab, Pakistan",
    contacts: [
      { label: "WhatsApp", value: "+86 131 2213 3712", href: "https://wa.me/8613122133712", icon: MessageCircle },
      { value: "info.ahmedistiak@gmail.com", href: "mailto:info.ahmedistiak@gmail.com", icon: Mail },
    ],
  },
];

type OfficeCardProps = {
  office: Office;
};

const socialLinks = [
  { name: "Instagram", href: "https://www.instagram.com/orbischolarcn", icon: Instagram },
  { name: "YouTube", href: "https://www.youtube.com/@OrbiScholarcn", icon: Youtube },
  { name: "X", href: "https://x.com/orbischolar", icon: Twitter },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/orbi-scholar-248a28454", icon: Linkedin },
  { name: "TikTok", href: "https://www.tiktok.com/@orbischolar", icon: Music2 },
  { name: "Reddit", href: "https://www.reddit.com/user/OrbiScholar/", icon: RedditIcon },
];

const facebookPages = [
  { name: "Global", href: "https://www.facebook.com/OrbiScholarcn" },
  { name: "Rajshahi", href: "https://www.facebook.com/orbischolarbangladesh" },
  { name: "Dhaka", href: "https://www.facebook.com/OrbiScholar.Dhaka" },
];

const OfficeCard = ({ office }: OfficeCardProps) => {
  const isFeatured = Boolean(office.featured);

  return (
    <Card
      className={`h-full rounded-md shadow-sm ${
        isFeatured
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-card-foreground"
      }`}
    >
      <CardHeader className="space-y-4 pb-4">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-md ${
            isFeatured ? "bg-primary-foreground/10" : "bg-primary/10 text-primary"
          }`}
        >
          <Building2 className="h-5 w-5" aria-hidden="true" />
        </div>
        <CardTitle className="text-xl">{office.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="flex items-start gap-3">
          <MapPin
            className={`mt-0.5 h-5 w-5 shrink-0 ${
              isFeatured ? "text-primary-foreground/80" : "text-primary"
            }`}
            aria-hidden="true"
          />
          <p
            className={`text-sm leading-6 ${
              isFeatured ? "text-primary-foreground/90" : "text-muted-foreground"
            }`}
          >
            {office.address}
          </p>
        </div>
        <div
          className={`space-y-3 border-t pt-4 ${
            isFeatured ? "border-primary-foreground/20" : "border-border"
          }`}
        >
          {office.contacts.map(({ label, value, href, icon: Icon }) => {
            const isExternal = href.startsWith("https://");

            return (
              <a
                key={`${value}-${label ?? "contact"}`}
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noreferrer" : undefined}
                className={`flex min-w-0 items-start gap-3 text-sm transition-opacity hover:opacity-75 ${
                  isFeatured ? "text-primary-foreground" : "text-foreground"
                }`}
              >
                <Icon
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    isFeatured ? "text-primary-foreground/80" : "text-primary"
                  }`}
                  aria-hidden="true"
                />
                <span className="min-w-0 break-words">
                  {label && (
                    <span
                      className={`mr-2 ${
                        isFeatured ? "text-primary-foreground/70" : "text-muted-foreground"
                      }`}
                    >
                      {label}
                    </span>
                  )}
                  {value}
                </span>
              </a>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
     
      <main>
        <section className="border-b border-primary-foreground/15 bg-primary text-primary-foreground">
          <div className="container py-14 md:py-20">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary-foreground/80">
              OrbiScholar
            </p>
            <h1 className="max-w-3xl font-display text-4xl font-bold text-primary-foreground md:text-5xl">
              Contact Us
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-primary-foreground/85 md:text-lg">
              Connect with our team at the office nearest you. We’re here to support your education journey.
            </p>
          </div>
        </section>

        <section className="container py-12 md:py-16" aria-labelledby="offices-heading">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="offices-heading"
                className="font-display text-2xl font-semibold text-foreground md:text-3xl"
              >
                Our offices
              </h2>
              <p className="mt-2 text-muted-foreground">
                Find our contact details and location information below.
              </p>
            </div>
            <a
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
              href="mailto:support@orbischolar.com"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email our team
            </a>
          </div>

          <div className="mb-8 rounded-md border border-border bg-card p-5">
            <h3 className="mb-4 font-display text-lg font-semibold text-foreground">
              Follow us
            </h3>
            <div className="flex flex-wrap gap-3">
              {facebookPages.map((page) => (
                <a
                  key={page.name}
                  href={page.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-4 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                  aria-label={`OrbiScholar ${page.name} on Facebook`}
                >
                  <Facebook className="h-4 w-4" aria-hidden="true" />
                  Facebook - {page.name}
                </a>
              ))}
              {socialLinks.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-4 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                  aria-label={`OrbiScholar on ${name}`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {name}
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {offices.map((office) => (
              <OfficeCard key={office.name} office={office} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Contact;