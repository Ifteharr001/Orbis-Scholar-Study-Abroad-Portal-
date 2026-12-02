"use client";

import { useSyncExternalStore } from "react";
import { sanitizeRichText } from "@/lib/rich-text";

const subscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

export function RichTextContent({ value }: { value: string }) {
  const isClient = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const html = isClient ? sanitizeRichText(value || "") : "";

  return <div className="rich-text-content" dangerouslySetInnerHTML={{ __html: html }} />;
}
