const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Colors
content = content.replace(/bg-\[\#050505\]/g, 'bg-zinc-50');
content = content.replace(/bg-\[\#0A0A0A\]/g, 'bg-white');
content = content.replace(/bg-\[\#111\]/g, 'bg-zinc-50');
content = content.replace(/bg-\[\#141414\]/g, 'bg-white');

// Borders
content = content.replace(/border-white\/10/g, 'border-zinc-200');
content = content.replace(/border-white\/5/g, 'border-zinc-100');
content = content.replace(/border-white\/20/g, 'border-zinc-300');

// Backgrounds
content = content.replace(/bg-white\/5/g, 'bg-zinc-50');
content = content.replace(/bg-white\/10/g, 'bg-zinc-100');
content = content.replace(/bg-white\/20/g, 'bg-zinc-200');
content = content.replace(/bg-white\/\[0\.02\]/g, 'bg-zinc-50/50');
content = content.replace(/bg-white\/\[0\.01\]/g, 'bg-white');
content = content.replace(/bg-zinc-900\/50/g, 'bg-white');
content = content.replace(/bg-zinc-900\/80/g, 'bg-white/80');
content = content.replace(/bg-zinc-900/g, 'bg-white');
content = content.replace(/bg-zinc-800/g, 'bg-zinc-100');
content = content.replace(/bg-zinc-700/g, 'bg-zinc-300');
content = content.replace(/bg-black/g, 'bg-zinc-900');

// Text colors (careful with order)
content = content.replace(/text-zinc-500/g, 'TEXT_ZINC_500_TMP');
content = content.replace(/text-zinc-400/g, 'text-zinc-500');
content = content.replace(/text-zinc-300/g, 'text-zinc-600');
content = content.replace(/text-zinc-200/g, 'text-zinc-800');
content = content.replace(/TEXT_ZINC_500_TMP/g, 'text-zinc-400');
content = content.replace(/text-white/g, 'text-zinc-900');

// Specific fixes
content = content.replace(/bg-white text-black/g, 'bg-zinc-900 text-white');
content = content.replace(/text-zinc-900 px-8/g, 'text-white px-8'); // Fix primary buttons
content = content.replace(/text-zinc-900 py-3\.5/g, 'text-white py-3.5'); // Fix modal button
content = content.replace(/text-zinc-900 ml-0\.5/g, 'text-white ml-0.5'); // Fix send icon
content = content.replace(/text-zinc-900 font-medium hover:bg-zinc-200/g, 'text-white font-medium hover:bg-zinc-800'); // Fix specific buttons
content = content.replace(/text-zinc-900 px-4 py-2/g, 'text-white px-4 py-2'); // Fix specific buttons

fs.writeFileSync('src/App.tsx', content);
console.log('Done');
