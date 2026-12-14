import { QRCodeSVG } from 'qrcode.react';
import { Copy, Phone, QrCode, X } from 'lucide-react';
import { ServiceProvider } from '../../types';

interface QRModalProps {
  provider: ServiceProvider | null;
  onClose: () => void;
  onCopyPhone: (phone: string, name: string) => void;
}

export function QRModal({ provider, onClose, onCopyPhone }: QRModalProps) {
  if (!provider) return null;

  const qrValue = `https://wa.me/${provider.whatsapp}?text=${encodeURIComponent(
    `مرحباً ${provider.name}، تواصلت معك عبر Tan-Tan Service`
  )}`;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-[#141416] border border-slate-200 dark:border-[#2d2d31] rounded-3xl max-w-sm w-full p-6 text-center space-y-4 shadow-2xl"
        dir="rtl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-amber-500 font-black text-sm">
            <QrCode className="w-5 h-5" />
            <span>رمز الاستجابة السريعة QR</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-100 dark:bg-[#1e1e21] text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-1">
          <h3 className="text-base font-black text-slate-900 dark:text-white">{provider.name}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {provider.categoryLabel} • {provider.location}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl inline-flex items-center justify-center border border-slate-200 shadow-inner">
          <QRCodeSVG value={qrValue} size={180} level="M" includeMargin={false} />
        </div>

        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          امسح الرمز بكاميرا الهاتف للتواصل المباشر عبر الواتساب مع الحرفي في طانطان
        </p>

        <div className="grid grid-cols-2 gap-2">
          <a
            href={`tel:${provider.phone}`}
            className="flex items-center justify-center gap-1.5 py-2.5 bg-slate-900 dark:bg-[#1e1e21] text-white rounded-xl text-xs font-bold"
          >
            <Phone className="w-3.5 h-3.5 text-amber-400" />
            <span>اتصال</span>
          </a>
          <button
            type="button"
            onClick={() => onCopyPhone(provider.phone, provider.name)}
            className="flex items-center justify-center gap-1.5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-black cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>نسخ الرقم</span>
          </button>
        </div>
      </div>
    </div>
  );
}
