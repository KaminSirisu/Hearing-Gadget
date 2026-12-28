const ORDERED_ITEM = /^(\d+)[.)]\s*/;
const UNORDERED_ITEM = /^[-•]\s*/;
// Longest line still treated as a heading ("ลำดับการปรับตั้งเสียงแบบง่ายๆ" is 29)
const HEADING_MAX_LENGTH = 40;

function listMarker(line) {
    const ordered = line.match(ORDERED_ITEM);
    if (ordered) return { ordered: true, number: Number(ordered[1]), text: line.slice(ordered[0].length) };
    const unordered = line.match(UNORDERED_ITEM);
    if (unordered) return { ordered: false, text: line.slice(unordered[0].length) };
    return null;
}

// Turns the plain-text product description (typed in admin, copied from the old store) into blocks to render:
// - "1. …" lines become a numbered list, "- …" lines a bullet list
// - a short line on its own, or right above a list, becomes a heading ("จุดเด่น", "ข้อมูลทางเทคนิค")
// - everything else stays a paragraph, keeping its line breaks
// Blank lines end a paragraph or list. Every bit of text ends up in some block: nothing is dropped.
export function parseDescription(text) {
    const lines = (text ?? '').replace(/\r/g, '').split('\n').map((line) => line.trim());
    const blocks = [];
    let current = null; // the paragraph or list still being added to

    lines.forEach((line, i) => {
        if (line === '') {
            current = null;
            return;
        }

        const item = listMarker(line);
        if (item) {
            if (current?.type !== 'list' || current.ordered !== item.ordered) {
                current = { type: 'list', ordered: item.ordered, start: item.number ?? 1, items: [] };
                blocks.push(current);
            }
            current.items.push(item.text);
            return;
        }

        // A plain line right under a list item continues that item ("1. เปิดเครื่อง…" then its next line)
        if (current?.type === 'list') {
            current.items[current.items.length - 1] += `\n${line}`;
            return;
        }

        const previous = lines[i - 1] ?? '';
        const next = lines[i + 1] ?? '';
        const startsBlock = current === null && previous === '';
        const isHeading = startsBlock && line.length <= HEADING_MAX_LENGTH && (next === '' || listMarker(next) !== null);
        if (isHeading) {
            blocks.push({ type: 'heading', text: line });
            current = null;
            return;
        }

        if (current?.type !== 'paragraph') {
            current = { type: 'paragraph', lines: [] };
            blocks.push(current);
        }
        current.lines.push(line);
    });

    return blocks;
}
