export const name="glyphs-fill";
export const id="dl_dfc479b3f81beeb6b6c2";
export const url=new URL("../icons/text-editing/headings-fonts/glyphs/glyphs-fill.svg?v=49353cd3f7c82c1dfd79e93cf86238df200a481658155b848bbc17380b6d4d4b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
