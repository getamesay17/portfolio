import { socialLinks } from "@/lib/data";
import { Github, Mail, Send, Instagram } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  github: <Github size={20} />,
  mail: <Mail size={20} />,
  telegram: <Send size={20} />,
  instagram: <Instagram size={20} />,
};

export default function Footer() {
  return (
    <footer className="w-full py-8 mt-24 border-t border-white/5">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 glass rounded-full text-zinc-400 hover:text-accent-dark transition-colors md:hidden"
            >
              {iconMap[link.icon]}
            </a>
          ))}
          <div className="hidden md:flex gap-6">
            {socialLinks.map((link) => (
               <a
               key={link.name}
               href={link.url}
               target="_blank"
               rel="noopener noreferrer"
               className="text-sm text-zinc-400 hover:text-white transition-colors uppercase tracking-widest font-mono"
             >
               {link.name}
             </a>
            ))}
          </div>
        </div>
        <p className="text-zinc-500 text-sm font-mono text-center md:text-right">
          © {new Date().getFullYear()} Getasil Setegn. Built with Technical Elegance.
        </p>
      </div>
    </footer>
  );
}
