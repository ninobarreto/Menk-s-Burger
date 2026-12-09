import { useEffect, useRef, useState } from 'react';
import { CreditCard, ExternalLink, ShieldCheck } from 'lucide-react';
import { formatMoney } from '../data/catalog';
import type { Currency, Locale, PayPalConfig } from '../types';
import { extractHostedButtonId, getPayPalCheckoutUrl } from '../utils/paypal';

declare global {
  interface Window {
    paypal?: {
      HostedButtons?: (options: { hostedButtonId: string }) => {
        render: (selectorOrEl: string | HTMLElement) => Promise<void> | void;
      };
    };
  }
}

interface PayPalCheckoutBoxProps {
  protocol: string;
  amount: number;
  currency: Currency;
  locale: Locale;
  paypalConfig: PayPalConfig;
  labels: {
    boxTitle: string;
    boxSubtitle: string;
    payNowButton: string;
    pendingConfigHint: string;
    sdkLoading: string;
    sdkFallback: string;
    secureBadge: string;
  };
}

export function PayPalCheckoutBox({
  protocol,
  amount,
  currency,
  locale,
  paypalConfig,
  labels,
}: PayPalCheckoutBoxProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const hostedButtonId = extractHostedButtonId(paypalConfig.hostedButtonId);
  const containerId = hostedButtonId
    ? `paypal-container-${hostedButtonId}`
    : 'paypal-container';
  const checkoutUrl = getPayPalCheckoutUrl(paypalConfig);

  const [sdkState, setSdkState] = useState<'idle' | 'loading' | 'ready' | 'error'>(
    hostedButtonId ? 'loading' : 'idle'
  );

  useEffect(() => {
    if (!hostedButtonId) {
      setSdkState('idle');
      return;
    }

    let cancelled = false;
    let attempts = 0;
    const maxAttempts = 25;
    let timerId: number | undefined;

    const mountHostedButton = () => {
      if (cancelled) return;
      const hostEl = containerRef.current;
      if (!hostEl) return;

      if (window.paypal?.HostedButtons) {
        hostEl.replaceChildren();
        try {
          const maybePromise = window.paypal
            .HostedButtons({ hostedButtonId })
            .render(`#${containerId}`);
          Promise.resolve(maybePromise)
            .then(() => {
              if (!cancelled) setSdkState('ready');
            })
            .catch(() => {
              if (!cancelled) setSdkState('error');
            });
        } catch {
          if (!cancelled) setSdkState('error');
        }
        return;
      }

      attempts += 1;
      if (attempts < maxAttempts) {
        setSdkState('loading');
        timerId = window.setTimeout(mountHostedButton, 250);
      } else {
        setSdkState('error');
      }
    };

    mountHostedButton();

    return () => {
      cancelled = true;
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
      containerRef.current?.replaceChildren();
    };
  }, [hostedButtonId, containerId]);

  return (
    <div className="rounded-[3px] border border-[#0070ba]/35 bg-[#f4f8fc] p-4 text-[#16263a]">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[2px] bg-[#003087] text-white">
            <CreditCard className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <strong className="block text-xs font-extrabold uppercase tracking-[0.08em] text-[#003087]">
              {labels.boxTitle}
            </strong>
            <span className="font-mono text-[11px] font-semibold text-[#425a75]">
              {protocol}
            </span>
          </div>
        </div>
        <strong className="font-display tabular-nums text-2xl leading-none text-[#003087]">
          {formatMoney(amount, currency, locale)}
        </strong>
      </div>

      <p className="mt-2 text-xs leading-relaxed text-[#354c66]">
        {labels.boxSubtitle}
      </p>

      {hostedButtonId && (
        <div className="mt-3">
          {sdkState === 'loading' && (
            <p className="mb-2 text-[11px] font-semibold text-[#425a75]">
              {labels.sdkLoading}
            </p>
          )}
          <div id={containerId} ref={containerRef} className="min-h-[44px]" />
          {sdkState === 'error' && (
            <p className="mt-1.5 text-[11px] text-[#5c3b1e]">{labels.sdkFallback}</p>
          )}
        </div>
      )}

      {checkoutUrl ? (
        <a
          href={checkoutUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[3px] bg-[#0070ba] px-4 text-xs font-extrabold uppercase tracking-[0.07em] text-white transition-colors hover:bg-[#005ea6]"
        >
          <span>{labels.payNowButton}</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      ) : (
        <div className="mt-3 rounded-[2px] border border-[#0070ba]/30 bg-white/90 p-3 text-xs leading-relaxed text-[#2c425a]">
          {labels.pendingConfigHint}
        </div>
      )}

      <div className="mt-2.5 flex items-center gap-1.5 text-[11px] font-semibold text-[#425a75]">
        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#0070ba]" aria-hidden="true" />
        <span>{labels.secureBadge}</span>
      </div>
    </div>
  );
}
