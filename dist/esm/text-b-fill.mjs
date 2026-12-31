export const name="text-b-fill";
export const id="dl_2dbd802d7f91ca9c7085";
export const url=new URL("../icons/text-editing/headings-fonts/text-b/text-b-fill.svg?v=0a4e48a8e3b16125540e5e19fb2eff6eab0d5a8c6819e39df2884079c9455a2a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
