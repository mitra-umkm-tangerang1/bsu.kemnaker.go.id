import React from 'react';

export const ProgramOverview: React.FC = () => {
  return (
    <section className="w-full bg-white py-12 sm:py-14">
      <div className="max-w-3xl mx-auto px-6 sm:px-8 space-y-7 text-[16px] sm:text-[17px] leading-[1.85] text-[#2B3440] font-light text-justify">
        <p>
          Pemerintah kembali menghadirkan Bantuan Subsidi Upah (BSU) 2026
          sebagai bentuk dukungan untuk mempertahankan daya beli dan menjaga
          ketahanan ekonomi pekerja/buruh.
        </p>
        <p>
          Program Bantuan Pemerintah berupa subsidi gaji/upah dalam bentuk uang
          tunai sebesar Rp300.000,- per bulan selama 3 bulan,{' '}
          <strong className="font-bold text-[#1F2937]">
            yang dibayarkan sekaligus dengan total Rp900.000,-.
          </strong>
        </p>
      </div>
    </section>
  );
};
