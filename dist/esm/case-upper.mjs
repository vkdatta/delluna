export const name="case-upper";
export const id="dl_2c07a38fb8db4d98912c";
export const url=new URL("../icons/text-editing/headings-fonts/case-upper/case-upper.svg?v=fa24badf5e7ba206b3e1e31b726f42398026786948da89d467490b520ac2c3e8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
