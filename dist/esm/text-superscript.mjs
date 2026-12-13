export const name="text-superscript";
export const id="dl_5f18bf274d17bb389609";
export const url=new URL("../icons/text-editing/headings-fonts/text-superscript/text-superscript.svg?v=14b923cee81ce8267e7acd321dbae0084cc627c5cb57d5d4fc43e86a74648dc2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
