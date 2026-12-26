import { useEffect, useRef } from 'react';
import { X, ArrowUpLeft } from 'lucide-react';
import { HERO_COPY, REGISTRATION_URL } from '../data/programData';

interface RegistrationModalProps {
  open: boolean;
  onClose: () => void;
}

export function RegistrationModal({ open, onClose }: RegistrationModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="registration-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#253E28]/60 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#FFFBE7] border border-[#253E28]/20 p-7 sm:p-9 text-right"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#253E28]/15">
          <div>
            <p className="font-en-display text-xs font-bold tracking-[0.12em] text-[#FF5A36]" dir="ltr">
              {HERO_COPY.wordmark}
            </p>
            <h3
              id="registration-modal-title"
              className="mt-1.5 text-xl sm:text-2xl font-extrabold text-[#253E28]"
            >
              ثبت‌نام و درخواست ورود
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره"
            className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-[#253E28]/20 text-[#253E28] hover:border-[#FF5A36] hover:text-[#FF5A36] transition-colors cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="py-6 space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#253E28]/85">
          {REGISTRATION_URL ? (
            <p>برای تکمیل درخواست ورود به برنامه EMERGENCE، به صفحه رسمی ثبت‌نام منتقل می‌شوید.</p>
          ) : (
            <>
              <p>
                لینک رسمی فرم ثبت‌نام و درخواست ورود هنوز متصل نشده است.
              </p>
              <p className="text-xs sm:text-sm text-[#253E28]/65 border border-dashed border-[#1679C5]/45 bg-[#1679C5]/[0.05] px-4 py-3">
                محل اتصال لینک نهایی ثبت‌نام — مقدار{' '}
                <code dir="ltr" className="font-mono text-[#1679C5]">
                  REGISTRATION_URL
                </code>{' '}
                در فایل داده‌ها قابل جایگزینی است.
              </p>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-[#253E28]/15">
          {REGISTRATION_URL && (
            <a
              href={REGISTRATION_URL}
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-2.5 text-sm font-bold text-[#FFFBE7] hover:bg-[#253E28] transition-colors"
            >
              <span>ورود به فرم ثبت‌نام</span>
              <ArrowUpLeft className="h-4 w-4" />
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#253E28]/25 px-6 py-2.5 text-sm font-semibold text-[#253E28] hover:border-[#253E28] transition-colors cursor-pointer"
          >
            متوجه شدم
          </button>
        </div>
      </div>
    </div>
  );
}
