import { useEffect, useState } from "react";

// Types each word, pauses, deletes it, then moves to the next.
export function useTypewriter(words, { type = 70, erase = 40, hold = 1600, start = true } = {}) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!start) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(words[index]);
      const t = setTimeout(() => setIndex((i) => (i + 1) % words.length), hold * 1.5);
      return () => clearTimeout(t);
    }
    const word = words[index];
    let t;
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), hold);
    else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    } else {
      t = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? erase : type
      );
    }
    return () => clearTimeout(t);
  }, [text, deleting, index, words, type, erase, hold, start]);

  return text;
}
