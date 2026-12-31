export const name="type";
export const id="dl_11ea2afa1c054dd7a986";
export const url=new URL("../icons/text-editing/headings-fonts/type/type.svg?v=f4733b0a13769e06109e226d7db545c00898716d3ee0c9d518e525890ead3ed3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
