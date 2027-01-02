export const name="border-style-fill";
export const id="dl_a3bdc81a6a37ed96c3a0";
export const url=new URL("../icons/text-editing/tables/border-style/border-style-fill.svg?v=9df42b1a6b67f3b57f6fb82cfd515758f3203e929eac404f975d546464b68e5c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
