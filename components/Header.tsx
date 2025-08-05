
import React from 'react';
import { BRAND_INFO } from '../constants';

const Header: React.FC = () => {
  return (
    <header className="bg-secondary-light shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <a href={BRAND_INFO.website} target="_blank" rel="noopener noreferrer" className="flex-shrink-0">
              <img 
                className="h-12" 
                src={BRAND_INFO.logo.title} 
                alt={`${BRAND_INFO.organizationShortName} Logo`}
              />
            </a>
          </div>
          <div className="hidden md:block">
             <h1 className="text-xl font-bold tracking-wider text-primary">AI-Powered FEA Automation</h1>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
