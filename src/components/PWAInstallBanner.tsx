import React, {useState} from 'react';
import {CheckCircle2, Download, Share, X} from 'lucide-react';
import {usePWAInstall} from '../hooks/usePWAInstall';
import type {Language} from '../data/dindigulData';

interface PWAInstallBannerProps {
  language: Language;
  variant?: 'banner' | 'button' | 'icon';
}

export const PWAInstallBanner: React.FC<PWAInstallBannerProps> = ({
  language,
  variant = 'button',
}) => {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  const handleAction = async () => {
    if (isInstallable && !isInstalled) {
      await install();
    } else {
      setShowGuideModal(true);
    }
  };

  const buttonLabel =
    language === 'ta' ? 'மொபைல் ஆப் நிறுவவும்' : 'Install Mobile App';

  return (
    <>
      {variant === 'icon' ? (
        <button
          type="button"
          onClick={handleAction}
          aria-label={
            isInstalled
              ? language === 'ta'
                ? 'ஆப் நிறுவப்பட்டுள்ளது — வழிகாட்டி'
                : 'App installed — view install info'
              : buttonLabel
          }
          title={
            isInstalled
              ? language === 'ta'
                ? 'ஆப் நிறுவப்பட்டுள்ளது'
                : 'App Installed'
              : buttonLabel
          }
          className="inline-flex items-center justify-center min-h-[34px] min-w-[34px] sm:min-h-[36px] sm:min-w-[36px] px-1.5 sm:px-2.5 rounded-full bg-[#6B1D2F]/70 hover:bg-[#7F2237]/85 active:scale-[0.96] text-[#F5D061] border border-[rgba(212,175,55,0.55)] transition-all shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
        >
          {isInstalled ? (
            <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-300 shrink-0" aria-hidden="true" />
          ) : (
            <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
          )}
        </button>
      ) : isInstalled ? (
        <div className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            {language === 'ta' ? 'ஆப் நிறுவப்பட்டுள்ளது' : 'App Installed'}
          </span>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleAction}
          className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-xl bg-[#6B1D2F] hover:bg-[#7F2237] active:scale-[0.99] text-white border border-[#D4AF37]/65 text-sm font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
        >
          <Download
            className="w-4 h-4 text-[#F3D36B] shrink-0"
            aria-hidden="true"
          />
          <span>{buttonLabel}</span>
        </button>
      )}

      {showGuideModal && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#061526]/75 backdrop-blur-xs p-0 sm:p-4 text-left"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
          onClick={() => setShowGuideModal(false)}
        >
          <div
            className="w-full sm:max-w-md bg-white text-slate-900 rounded-t-3xl sm:rounded-2xl p-6 shadow-2xl border border-[#D4AF37]/50"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0A2540] text-[#D4AF37] flex items-center justify-center shrink-0">
                  {isInstalled ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  ) : isIOS ? (
                    <Share className="w-5 h-5" />
                  ) : (
                    <Download className="w-5 h-5" />
                  )}
                </div>
                <h3
                  id="pwa-guide-title"
                  className="font-display text-base font-bold text-[#0A2540]"
                >
                  {isInstalled
                    ? language === 'ta'
                      ? 'மொபைல் ஆப் நிறுவப்பட்டுள்ளது'
                      : 'App Installed on Device'
                    : language === 'ta'
                      ? isIOS
                        ? 'iPhone / iPad-இல் நிறுவும் முறை'
                        : 'மொபைல் ஆப்-ஆக நிறுவும் முறை'
                      : isIOS
                        ? 'Install on iPhone / iPad'
                        : 'Install Dindigul Live App'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                aria-label={language === 'ta' ? 'மூடு' : 'Close'}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isInstalled ? (
              <p className="mt-4 text-sm text-slate-700 leading-relaxed">
                {language === 'ta'
                  ? 'திண்டுக்கல் மாவட்ட நிர்வாக ஆப் (Dindigul Live) உங்கள் சாதனத்தில் வெற்றிகரமாக நிறுவப்பட்டுள்ளது. அவசர எண்கள் மற்றும் மாவட்ட வழிகாட்டி ஆஃப்லைனிலும் இயங்கும்.'
                  : 'Dindigul Live Citizen App is already installed in standalone mode on your device, with offline access to the district directory and 24x7 emergency helplines.'}
              </p>
            ) : (
              <ol className="mt-4 space-y-3 text-sm text-slate-700 leading-relaxed list-decimal list-inside">
                {isIOS ? (
                  language === 'ta' ? (
                    <>
                      <li>
                        Safari உலாவியின் கீழே உள்ள <strong>Share</strong> பொத்தானைத் தட்டவும்.
                      </li>
                      <li>
                        கீழே நகர்த்தி <strong>Add to Home Screen</strong> என்பதைத் தேர்வு செய்யவும்.
                      </li>
                      <li>
                        வலது மேல் மூலையில் உள்ள <strong>Add</strong> பொத்தானை அழுத்தவும்.
                      </li>
                    </>
                  ) : (
                    <>
                      <li>
                        Tap the <strong>Share</strong> button in the Safari toolbar.
                      </li>
                      <li>
                        Scroll down and select <strong>Add to Home Screen</strong>.
                      </li>
                      <li>
                        Tap <strong>Add</strong> in the top-right corner.
                      </li>
                    </>
                  )
                ) : language === 'ta' ? (
                  <>
                    <li>
                      Chrome அல்லது Edge உலாவியின் முகவரிப் பட்டியில் உள்ள{' '}
                      <strong>Install</strong> ஐகானை அல்லது மெனு (⋮) பொத்தானைத் தட்டவும்.
                    </li>
                    <li>
                      <strong>Install App</strong> அல்லது{' '}
                      <strong>Add to Home screen</strong> என்பதைத் தேர்ந்தெடுக்கவும்.
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      Tap the <strong>Install</strong> icon in the address bar or open your browser menu (⋮).
                    </li>
                    <li>
                      Choose <strong>Install App</strong> or{' '}
                      <strong>Add to Home Screen</strong> for instant offline access.
                    </li>
                  </>
                )}
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="mt-6 w-full min-h-[44px] rounded-xl bg-[#0A2540] hover:bg-[#133863] text-white text-sm font-semibold border border-[#D4AF37]/50 transition-colors"
            >
              {language === 'ta' ? 'புரிந்தது' : 'Got it'}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
