import { Heart } from 'lucide-react';
import { TranslationDict } from '../data/translations';

interface FooterProps {
  t: TranslationDict;
}

export function Footer({ t }: FooterProps) {
  return (
    <footer className="bg-[#121212] border-t border-[#222222] text-[#888888] text-xs py-8 mt-12 px-4 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-white">Tan-Tan Service</span>
          <span className="text-slate-600">|</span>
          <span>{t.footerTagline}</span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-500">
          <span>{t.footerLove}</span>
          <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
        </div>
        <div>
          <span>{t.footerRights}</span>
        </div>
      </div>
    </footer>
  );
}
