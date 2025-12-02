import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import Link from "next/link";

const socialLinks = [
  { name: "Facebook", icon: <Facebook className="social-icon" />, url: "#" },
  { name: "Twitter", icon: <Twitter className="social-icon" />, url: "#" },
  { name: "Instagram", icon: <Instagram className="social-icon" />, url: "#" },
  { name: "Linkedin", icon: <Linkedin className="social-icon" />, url: "#" },
];

const Footer = () => {
  return (
    <footer className="border-t border-slate-100 bg-white px-12 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col items-center justify-between space-y-3 sm:flex-row sm:space-y-0">
          <p className="text-sm text-slate-500">
            © 2025 Entreprise. Tous droits réservés.
          </p>
          <nav className="flex gap-3">
            <Link href={"#"} className="footer-link">
              Cookies
            </Link>
            <Link href={"#"} className="footer-link">
              Confidentialité
            </Link>
            <Link href={"#"} className="footer-link">
              Conditions
            </Link>
          </nav>
        </div>

        <nav className="flex justify-center gap-4">
          {socialLinks.map((link, i) => (
            <Link
              key={i}
              href={link.url}
              aria-label={link.name}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-slate-100"
            >
              {link.icon}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
