import React from 'react';
import {KemnakerLogo} from './KemnakerLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#15416E] text-white pt-12 pb-10">
      <div className="max-w-3xl mx-auto px-6 sm:px-8 flex flex-col items-center text-center">
        <KemnakerLogo variant="white" size="md" />

        <address className="not-italic mt-9 text-[14.5px] sm:text-[15px] leading-[1.8] text-white/90 font-light">
          Jl. Jendral Gatot Subroto Kav. 51, Daerah Khusus Ibukota
          <br />
          Jakarta 12750, Indonesia
        </address>

        <div className="w-full border-t border-white/15 my-8" />

        <p className="text-[14px] sm:text-[14.5px] text-white/85 font-light">
          © 2026 - Bantuan Subsidi Upah
        </p>
      </div>
    </footer>
  );
};
