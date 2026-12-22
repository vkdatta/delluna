export const name="text-h-one-fill";
export const id="dl_1be19b4293079c42228a";
export const url=new URL("../icons/text-editing/headings-fonts/text-h-one/text-h-one-fill.svg?v=e07980dbd4254d97d28659e287cc8a03f12217481da75642cd6301023cb785cc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
