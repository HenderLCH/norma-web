import React from 'react'

interface RichTextBlockProps {
  text?: string | null
  className?: string
  linkClassName?: string
}

const HTML_TAG_REGEX = /<(b|strong|i|em|u|p|div|br|ul|ol|li|a|span)\b/i

function sanitizeRichHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, '')
    .replace(/\son\w+="[^"]*"/gi, '')
    .replace(/\son\w+='[^']*'/gi, '')
    .replace(/\s(?:bis_skin_checked|bis_register|data-darkreader-[a-z-]+)="[^"]*"/gi, '')
    .replace(/<(p|div)>\s*(?:&nbsp;|<br\s*\/?>|\s)*<\/\1>/gi, '')
    .replace(/javascript:/gi, '')
    .trim()
}

export function RichTextBlock({
  text,
  className = '',
  linkClassName = '[&_a]:underline [&_a]:text-[#006AE8] hover:[&_a]:opacity-80',
}: RichTextBlockProps) {
  if (!text || !text.trim()) return null

  if (HTML_TAG_REGEX.test(text)) {
    const cleanHtml = sanitizeRichHtml(text)
    return (
      <div
        className={`[&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-2 [&_p:last-child]:mb-0 ${linkClassName} ${className}`}
        dangerouslySetInnerHTML={{ __html: cleanHtml }}
      />
    )
  }

  return <p className={`whitespace-pre-line ${className}`}>{text}</p>
}
