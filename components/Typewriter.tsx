'use client';
import { useEffect, useState } from "react";

export function useTypewriter(strings: string[], speed = 75, pause = 1200) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const blinkTimer = setInterval(() => setBlink((v) => !v), 450);
    return () => clearInterval(blinkTimer);
  }, []);

  useEffect(() => {
    const current = strings[index % strings.length];
    const timeout = setTimeout(() => {
      const isEnd = subIndex === current.length;
      if (!deleting) {
        if (!isEnd) setSubIndex((s) => s + 1);
        else setDeleting(true);
      } else {
        if (subIndex > 0) setSubIndex((s) => s - 1);
        else {
          setDeleting(false);
          setIndex((i) => (i + 1) % strings.length);
        }
      }
    }, deleting ? Math.max(40, speed / 1.5) : speed);

    if (!deleting && subIndex === strings[index % strings.length].length) {
      const pauseTimer = setTimeout(() => setDeleting(true), pause);
      return () => {
        clearTimeout(timeout);
        clearTimeout(pauseTimer);
      };
    }
    return () => clearTimeout(timeout);
  }, [strings, index, subIndex, deleting, speed, pause]);

  const text = strings[index % strings.length].substring(0, subIndex);
  return { text, blink };
}
