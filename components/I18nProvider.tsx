'use client';
import React, { createContext, useContext } from 'react';

type Dict = any;
const Ctx = createContext<Dict | null>(null);

export function I18nProvider({ dict, children }: { dict: Dict, children: React.ReactNode }) {
  return <Ctx.Provider value={dict}>{children}</Ctx.Provider>;
}

export function useI18n<T = any>(): T {
  const d = useContext(Ctx);
  if (!d) throw new Error('I18n context missing');
  return d as T;
}
