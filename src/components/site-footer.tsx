import Link from "next/link";

import { Logo } from "@/components/logo";

const footerNav = [
  {
    title: "Ontdekken",
    links: [
      { title: "Alle leden", href: "/leden" },
      { title: "Oproepen", href: "/oproepen" },
      { title: "Uitgebreid zoeken", href: "/leden" },
    ],
  },
  {
    title: "Over",
    links: [
      { title: "Het verhaal", href: "/het-verhaal" },
      { title: "Blog", href: "/blog" },
      { title: "Contact", href: "/contact" },
      { title: "Gratis aanmelden", href: "/aanmelden" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="space-y-4">
            <Logo />
            <p className="max-w-xs text-sm text-muted-foreground">
              Vind, netwerk en ontwikkel met muzikanten in Nederland en België.
              Samen muziek maken begint hier.
            </p>
          </div>
          {footerNav.map((group) => (
            <div key={group.title} className="space-y-3">
              <h3 className="text-sm font-semibold">{group.title}</h3>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.title}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Ikbenmuzikant.nl</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-foreground">
              Privacy
            </Link>
            <Link href="/voorwaarden" className="hover:text-foreground">
              Voorwaarden
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
