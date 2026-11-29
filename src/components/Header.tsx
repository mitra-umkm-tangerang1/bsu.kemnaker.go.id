import React, {useState} from 'react';
import {KemnakerLogo} from './KemnakerLogo';

interface HeaderProps {
  onOpenCekNik: () => void;
}

const NAV_ITEMS = [
  {label: 'Beranda', href: '#beranda', action: 'scroll' as const},
  {label: 'Syarat', href: '#syarat', action: 'scroll' as const},
  {label: 'Pengecekan Resmi', href: '#pengecekan-resmi', action: 'scroll' as const},
  {label: 'Cek NIK', href: '#cek-nik', action: 'cek-nik' as const},
  {label: 'Pusat Bantuan', href: '#pusat-bantuan', action: 'scroll' as const},
];

export const Header: React.FC<HeaderProps> = ({onOpenCekNik}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    action: 'scroll' | 'cek-nik',
  ) => {
    setMenuOpen(false);
    if (action === 'cek-nik') {
      e.preventDefault();
      const target = document.querySelector('#cek-nik');
      if (target) {
        target.scrollIntoView({behavior: 'smooth', block: 'center'});
      }
      onOpenCekNik();
      return;
    }

    if (href === '#beranda') {
      e.preventDefault();
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/88 backdrop-blur-md border-b border-slate-200/60 transition-colors">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 h-[68px] flex items-center justify-between gap-8">
        {/* Brand Zone */}
        <a
          href="#beranda"
          onClick={(e) => handleNavClick(e, '#beranda', 'scroll')}
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#15416E] rounded"
          aria-label="Kementerian Ketenagakerjaan Republik Indonesia - Beranda"
        >
          <KemnakerLogo variant="navy" size="sm" />
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-[15px] font-medium text-[#2D3748]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href, item.action)}
              className="whitespace-nowrap shrink-0 hover:text-[#15416E] transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#15416E] hover:after:w-full after:transition-all"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile Hamburger Button (matches screenshot 3 horizontal bars) */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className="md:hidden inline-flex flex-col items-center justify-center w-11 h-11 -mr-1.5 rounded-lg hover:bg-slate-100/70 active:bg-slate-200/70 transition-colors focus-visible:outline-2 focus-visible:outline-[#15416E]"
        >
          <span className="sr-only">Menu</span>
          <span
            className={`block w-7 h-[2.5px] bg-[#787878] rounded-full transition-transform duration-200 ${
              menuOpen ? 'translate-y-[8.5px] rotate-45' : ''
            }`}
          />
          <span
            className={`block w-7 h-[2.5px] bg-[#787878] rounded-full my-[6px] transition-opacity duration-200 ${
              menuOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`block w-7 h-[2.5px] bg-[#787878] rounded-full transition-transform duration-200 ${
              menuOpen ? '-translate-y-[8.5px] -rotate-45' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile Dropdown Overlay (exact match to IMG_6506) */}
      {menuOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="md:hidden w-full bg-white/94 backdrop-blur-md border-t border-slate-100/80 shadow-sm pb-5 pt-2"
        >
          <ul className="flex flex-col items-center">
            {NAV_ITEMS.map((item) => (
              <li key={item.label} className="w-full text-center">
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href, item.action)}
                  className="block w-full py-3.5 text-[16px] font-normal text-[#2D3748] hover:text-[#15416E] hover:bg-slate-100/60 transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};
