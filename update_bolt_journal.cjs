const fs = require('fs');
const path = require('path');

const dir = '.jules';
if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
}

const file = path.join(dir, 'bolt.md');
const entry = `\n## ${new Date().toISOString().split('T')[0]} - Invoices Calculation Optimization\n**Learning:** In React components that derive multiple aggregate stats (e.g. totals, counts, and filtered lists) from a single dataset like \`jobs\`, chaining multiple \`.filter()\`, \`.reduce()\`, and \`.length\` calls leads to repeated array traversals and intermediate allocations on every render. \n**Action:** Always consolidate such operations into a single \`for...of\` loop inside a \`useMemo\` block to compute all derived stats in one pass (O(N)), avoiding redundant iterations and memory overhead.\n`;

fs.appendFileSync(file, entry);
console.log('Updated bolt journal');
