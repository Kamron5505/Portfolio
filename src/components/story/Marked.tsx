// Заголовок с подсветкой: «Делаю агентов, которые [ловят заявки]».
// Слова с дефисом и предлоги не отрываем: «ИИ-агентов» и «с бизнеса» — целиком.
export default function Marked({ text, tone = 'yellow' }: { text: string; tone?: 'yellow' | 'blue' }) {
  const glue = (s: string) =>
    s.split(/(\S+-\S+)/).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part));
  return text.split(/\[(.+?)\]/).map((part, i) =>
    i % 2 ? (
      <mark key={i} className={`hl ${tone === 'blue' ? 'hl-blue' : ''} ${part.length <= 17 ? 'whitespace-nowrap' : ''}`}>{part.replace(/(^| )(\S{1,2}) /g, '$1$2\u00a0')}</mark>
    ) : (
      <span key={i}>{glue(part)}</span>
    ),
  );
}
