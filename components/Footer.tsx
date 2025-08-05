
import React from 'react';
import { BRAND_INFO } from '../constants';
import { Github, Linkedin, Instagram, XIcon, Youtube, Rss } from 'lucide-react';

const socialIcons = {
  blog: <Rss size={20} />,
  linkedin: <Linkedin size={20} />,
  instagram: <Instagram size={20} />,
  github: <Github size={20} />,
  x: <XIcon size={20} />,
  youtube: <Youtube size={20} />,
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary-light text-gray-300 py-6 mt-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center space-x-6 mb-4">
          {Object.entries(BRAND_INFO.socialMedia).map(([platform, url]) => (
            <a
              key={platform}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-primary transition-colors duration-300"
              aria-label={platform}
            >
              {socialIcons[platform as keyof typeof socialIcons]}
            </a>
          ))}
        </div>
        <p className="text-sm mb-1">{BRAND_INFO.slogan}</p>
        <p className="text-sm">
          &copy; {new Date().getFullYear()} {BRAND_INFO.organizationLongName}. All Rights Reserved.
        </p>
         <p className="text-xs text-gray-400 mt-2">
          Developed by Sivakumar Pandian [ AI Products Engineering Team ]
        </p>
      </div>
    </footer>
  );
};

export default Footer;
