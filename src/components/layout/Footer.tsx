import { Github, Mail, Phone, MapPin } from 'lucide-react';
import { person } from '../../data/portfolio';

export default function Footer() {
  return (
    <footer className="bg-dark-card border-t border-dark-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Personal Info */}
          <div>
            <h3 className="text-lg font-display font-bold mb-4">{person.name}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {person.bio}
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-semibold text-gray-300 mb-4 uppercase tracking-wider">
              联系方式
            </h4>
            <div className="space-y-3">
              <a
                href={`mailto:${person.email}`}
                className="flex items-center text-gray-400 hover:text-primary transition-colors text-sm"
              >
                <Mail size={16} className="mr-3" />
                {person.email}
              </a>
              <a
                href={`tel:${person.phone}`}
                className="flex items-center text-gray-400 hover:text-primary transition-colors text-sm"
              >
                <Phone size={16} className="mr-3" />
                {person.phone}
              </a>
              <div className="flex items-center text-gray-400 text-sm">
                <MapPin size={16} className="mr-3" />
                {person.location}
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-sm font-semibold text-gray-300 mb-4 uppercase tracking-wider">
              社交媒体
            </h4>
            <div className="flex space-x-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-dark-bg rounded-lg hover:bg-primary/20 hover:text-primary transition-colors"
              >
                <Github size={20} />
              </a>
              <a
                href={`mailto:${person.email}`}
                className="p-2 bg-dark-bg rounded-lg hover:bg-primary/20 hover:text-primary transition-colors"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-dark-border text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} {person.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
