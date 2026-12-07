import type {Language} from '../data/dindigulData';

export type ShareResult = 'shared' | 'copied' | 'cancelled' | 'failed';

export function getSharePayload(language: Language) {
  const url =
    typeof window !== 'undefined' ? window.location.href : 'https://dindigul.nic.in/';

  if (language === 'ta') {
    return {
      title: 'திண்டுக்கல் மாவட்ட நிர்வாகம் — Dindigul Live Citizen App',
      text: 'திண்டுக்கல் மாவட்டத்தின் அரசு சேவைகள், வேலைவாய்ப்புகள், இ-சேவை, அவசர எண்கள் (1077) மற்றும் ஆஃப்லைன் வட்ட விவரங்கள் ஒரே ஆப்பில் — JK RD INNOVATIONS (TN-57):',
      url,
    };
  }

  return {
    title: 'Dindigul District Administration — Live Citizen App',
    text: 'Official-linked Dindigul District Citizen PWA (e-Sevai, Recruitment, 24x7 SOS Helplines & Offline Taluk/Block Directory) by JK RD INNOVATIONS (TN-57):',
    url,
  };
}

export function getWhatsAppShareUrl(language: Language): string {
  const {text, url} = getSharePayload(language);
  return `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;
}

export async function shareLiveApp(language: Language): Promise<ShareResult> {
  const payload = getSharePayload(language);

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share(payload);
      return 'shared';
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'cancelled';
      }
      // Fall through to clipboard copy
    }
  }

  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(`${payload.text} ${payload.url}`);
      return 'copied';
    } catch {
      return 'failed';
    }
  }

  return 'failed';
}
