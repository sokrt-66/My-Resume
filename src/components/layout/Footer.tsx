import { Github, Mail, Phone, MapPin } from 'lucide-react';
import { person } from '../../data/portfolio';

export default function Footer() {
  return (
    <footer className="bg-cream-200 border-t border-cream-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Personal Info */}
          <div>
            <h3 className="text-xl font-serif font-bold text-forest mb-4">{person.name}</h3>
            <p className="text-forest/60 text-sm leading-relaxed">
              {person.bio}
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xs font-semibold text-forest/50 uppercase tracking-widest mb-4">
              联系方式
            </h4>
            <div className="space-y-3">
              <a
                href={`mailto:${person.email}`}
                className="flex items-center text-forest/70 hover:text-accent transition-colors text-sm"
              >
                <Mail size={16} className="mr-3" />
                {person.email}
              </a>
              <a
                href={`tel:${person.phone}`}
                className="flex items-center text-forest/70 hover:text-accent transition-colors text-sm"
              >
                <Phone size={16} className="mr-3" />
                {person.phone}
              </a>
              <div className="flex items-center text-forest/70 text-sm">
                <MapPin size={16} className="mr-3" />
                {person.location}
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-xs font-semibold text-forest/50 uppercase tracking-widest mb-4">
              社交媒体
            </h4>
            <div className="flex space-x-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-cream-100 rounded-lg text-forest/70 hover:bg-accent hover:text-white transition-colors"
              >
                <Github size={20} />
              </a>
              <a
                href={`mailto:${person.email}`}
                className="p-3 bg-cream-100 rounded-lg text-forest/70 hover:bg-accent hover:text-white transition-colors"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-cream-300 text-center">
          <p className="text-forest/40 text-sm">
            © {new Date().getFullYear()} {person.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
