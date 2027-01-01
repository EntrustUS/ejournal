import { matchUrl, urlFor } from '../seo/routes';
import { isLocale, type Dictionary, type Language } from './languages';

const decode = (s: string) => s.replace(/&rsquo;/g, '’').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const encode = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Translates text, labels and internal links. Text without a translation stays in English. */
export function localizeHtml(html: string, language: Language, dictionary: Dictionary | null): string {
  if (!dictionary) return html;
  const translate = (text: string) => dictionary[decode(text).replace(/\s+/g, ' ').trim()];

  let result = html
    // A paragraph or list item with bold words is translated whole, <strong> tags and email links included: word order differs by language.
    .replace(/<(p|li)\b([^>]*)>((?:[^<]|<\/?strong>|<a href="mailto:[^"]*">|<\/a>)*)<\/\1>/g, (match, tag: string, attrs: string, inner: string) => {
      const translated = inner.includes('<strong>') && translate(inner);
      return translated ? `<${tag}${attrs}>${encode(translated).replace(/&lt;(\/?strong|a href="mailto:[^"]*"|\/a)&gt;/g, '<$1>')}</${tag}>` : match;
    })
    .replace(/>([^<]+)</g, (match, text: string) => {
      const translated = translate(text);
      return translated ? `>${text.replace(text.trim(), () => encode(translated))}<` : match;
    })
    .replace(/\s(alt|aria-label)="([^"]+)"/g, (match, name: string, text: string) => {
      const translated = translate(text);
      return translated ? ` ${name}="${encode(translated).replace(/"/g, '&quot;')}"` : match;
    });

  if (isLocale(language)) {
    result = result.replace(/href="(\/[^"#?]*)/g, (match, path: string) => {
      const { route } = matchUrl(path);
      return route === '404' ? match : `href="${urlFor(language, route)}`;
    });
  }
  return result;
}
