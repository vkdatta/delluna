export const name="text-columns";
export const id="dl_aac306392d5a70ab8466";
export const url=new URL("../icons/text-editing/headings-fonts/text-columns/text-columns.svg?v=172ac521a002019c6898b16f9a4a0e4930a3eb1f9275044312d4de6acc84f0f6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
