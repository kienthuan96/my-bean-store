import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';

const LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

/** Hiện chữ như bình thường, riêng [chữ](/duong-dan) thì thành link sang trang khác trong web. */
export default function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    const start = m.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));
    parts.push(<Link href={m[2]}>{m[1]}</Link>);
    last = start + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return (
    <>
      {parts.map((part, idx) => (
        <Fragment key={idx}>{part}</Fragment>
      ))}
    </>
  );
}
