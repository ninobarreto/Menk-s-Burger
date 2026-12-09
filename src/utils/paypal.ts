import type { PayPalConfig } from '../types';

const ALLOWED_PAYPAL_HOSTS = new Set([
  'paypal.com',
  'www.paypal.com',
  'paypal.me',
  'www.paypal.me',
]);

const HOSTED_BUTTON_ID_PATTERN = /^[A-Za-z0-9_-]{4,64}$/;

export function extractHostedButtonId(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';

  // Allow pasting a PayPal hostedButtons snippet and safely extract the ID
  const snippetMatch = trimmed.match(
    /hostedButtonId\s*:\s*["']([A-Za-z0-9_-]{4,64})["']/i
  );
  if (snippetMatch?.[1]) {
    return snippetMatch[1];
  }

  // Allow pasting a PayPal NCP payment link and extracting the button ID
  const ncpMatch = trimmed.match(
    /^https:\/\/(?:www\.)?paypal\.com\/ncp\/payment\/([A-Za-z0-9_-]{4,64})(?:[/?#].*)?$/i
  );
  if (ncpMatch?.[1]) {
    return ncpMatch[1];
  }

  return HOSTED_BUTTON_ID_PATTERN.test(trimmed) ? trimmed : '';
}

export function isValidPayPalHostedButtonId(raw: string): boolean {
  return HOSTED_BUTTON_ID_PATTERN.test(raw.trim());
}

export function sanitizePayPalUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return null;
    if (!ALLOWED_PAYPAL_HOSTS.has(parsed.hostname.toLowerCase())) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function getPayPalCheckoutUrl(config: PayPalConfig): string | null {
  const safeDirectUrl = sanitizePayPalUrl(config.paymentUrl);
  if (safeDirectUrl) return safeDirectUrl;

  const cleanButtonId = extractHostedButtonId(config.hostedButtonId);
  if (cleanButtonId) {
    return `https://www.paypal.com/ncp/payment/${encodeURIComponent(cleanButtonId)}`;
  }

  return null;
}

export const DEFAULT_PAYPAL_HOSTED_BUTTON_ID = 'ZYADJUUEVJT22';

export function getDefaultPayPalConfig(): PayPalConfig {
  const envButtonId = extractHostedButtonId(
    String(import.meta.env.VITE_PAYPAL_HOSTED_BUTTON_ID ?? '')
  );
  const envUrl =
    sanitizePayPalUrl(String(import.meta.env.VITE_PAYPAL_PAYMENT_URL ?? '')) ?? '';

  return {
    hostedButtonId: envButtonId || DEFAULT_PAYPAL_HOSTED_BUTTON_ID,
    paymentUrl: envUrl,
  };
}
