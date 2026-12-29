// The colour name is always written out too, so colour isn't the only cue
const swatches = { blue: 'bg-sky-500', orange: 'bg-orange-500', brown: 'bg-amber-800', yellow: 'bg-yellow-400' };

// Renders the blocks of one article from src/data/articles.js
const ArticleBody = ({ blocks }) => {
  return (
    <div className="space-y-6 text-lg leading-loose text-pretty">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'heading':
            return (
              <h2 key={i} id={`section-${i}`} className="scroll-mt-24 pt-6 text-xl leading-snug font-bold text-brand-ink sm:text-2xl">
                {block.text}
              </h2>
            );
          case 'lead':
            return <p key={i} className="font-bold text-brand-ink">{block.text}</p>;
          case 'image':
            return <img key={i} src={block.src} alt={block.alt} className="mx-auto max-h-80 w-auto max-w-full" />;
          case 'band':
            return (
              <div key={i} className="rounded-2xl bg-brand-soft p-5 sm:p-6">
                <h3 className="font-bold text-brand-ink">{block.heading}</h3>
                <p className="mt-2">{block.text}</p>
              </div>
            );
          case 'batteryColors':
            return (
              <ul key={i} aria-label="สีสติ๊กเกอร์ตามเบอร์ถ่าน" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {block.items.map((battery) => (
                  <li key={battery.size} className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 leading-snug">
                    <span aria-hidden="true" className={`h-8 w-8 shrink-0 rounded-full ${swatches[battery.color]}`} />
                    <span>
                      <span className="block font-bold text-brand-ink tabular-nums">{battery.size}</span>
                      <span className="text-base">{battery.name}</span>
                    </span>
                  </li>
                ))}
              </ul>
            );
          default:
            // apart: a closing point that is not part of the section above it
            return <p key={i} className={block.apart ? 'border-t border-slate-200 pt-8' : undefined}>{block.text}</p>;
        }
      })}
    </div>
  );
};

export default ArticleBody;
