import React from 'react';

export const InfoCalloutSection: React.FC = () => {
  return (
    <section className="w-full bg-white pt-4 pb-16 sm:pb-20">
      <div className="max-w-3xl mx-auto px-6 sm:px-8">
        <div className="bg-[#EFF3F6] border-l-[3px] border-[#15416E] px-6 py-7 sm:px-8 sm:py-8">
          <h2 className="text-[19px] sm:text-[21px] font-bold uppercase leading-[1.35] text-[#15416E] mb-5">
            INFORMASI PENGECEKAN PENERIMA BSU 2026
          </h2>

          <div className="space-y-5 text-[15.5px] sm:text-[16px] leading-[1.85] text-[#2B3440] font-light">
            <p>
              Mekanisme pengecekan status penerima BSU 2026 akan diumumkan
              secara resmi oleh Kementerian Ketenagakerjaan.
            </p>
            <p>
              Pantau terus website ini untuk mendapatkan informasi terbaru.
              Pastikan hanya mengakses informasi dari kanal resmi Kemnaker dan
              tidak memberikan data pribadi melalui tautan yang tidak
              terverifikasi.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
