'use client';
import Script from 'next/script';
import { useEffect, useState } from 'react';

export default function ReCaptchaV3({ siteKey }: { siteKey: string }) {
  return (
    <Script
      src={`https://www.google.com/recaptcha/api.js?render=${siteKey}`}
      strategy="afterInteractive"
    />
  );
}

export async function executeCaptcha(siteKey: string, action = 'contact'): Promise<string> {
  if (!(window as any).grecaptcha) {
    await new Promise<void>((resolve) => {
      const i = setInterval(() => {
        if ((window as any).grecaptcha) {
          clearInterval(i);
          resolve();
        }
      }, 100);
    });
  }
  return await (window as any).grecaptcha.execute(siteKey, { action });
}
