export const name="wheelchair-pickup-fill";
export const id="dl_846014ebe28b1e209204";
export const url=new URL("../icons/people/accessibility/wheelchair-pickup/wheelchair-pickup-fill.svg?v=e327a0603d5843073ddde8c59a6dfe5c3afb0d48fcc5749a8504cd6402c97572",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
