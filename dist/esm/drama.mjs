export const name="drama";
export const id="dl_7f1c98dda42b4eeb837c";
export const url=new URL("../icons/leisure/games-toys/drama/drama.svg?v=8383aac7f6df67f88f221fb02aa9335d9093ec3c91810ff4a0b2769b66a4e919",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
