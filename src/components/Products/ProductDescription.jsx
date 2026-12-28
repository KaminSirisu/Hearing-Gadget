// Renders the blocks from parseDescription(). Long text: ~70 characters a line and 16px so it's easy to read.
// Headings are h3 because the section title above them ("รายละเอียดสินค้า") is the h2.
const ProductDescription = ({ blocks }) => {
    return (
        <div className="mt-4 max-w-[70ch] space-y-4 text-base leading-loose text-pretty">
            {blocks.map((block, i) => {
                if (block.type === 'heading') {
                    // More space above than below, so the heading sits with the list it introduces
                    return <h3 key={i} className="pt-4 font-bold text-brand-ink">{block.text}</h3>;
                }
                if (block.type === 'list') {
                    const List = block.ordered ? 'ol' : 'ul';
                    return (
                        // start: a list split by text in between ("1." … text … "2.") keeps counting from 2
                        <List key={i} start={block.ordered ? block.start : undefined} className={`space-y-1 pl-6 marker:text-brand ${block.ordered ? 'list-decimal' : 'list-disc'}`}>
                            {block.items.map((item, j) => (
                                <li key={j} className="pl-1 whitespace-pre-line">{item}</li>
                            ))}
                        </List>
                    );
                }
                return <p key={i} className="whitespace-pre-line">{block.lines.join('\n')}</p>;
            })}
        </div>
    )
}

export default ProductDescription;
