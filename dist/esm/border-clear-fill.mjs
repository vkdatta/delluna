export const name="border-clear-fill";
export const id="dl_0821a6028b2ecbae8a04";
export const url=new URL("../icons/text-editing/tables/border-clear/border-clear-fill.svg?v=eaf5c85ed47b8ab342c06f2186d1a07e1b7805859a3638d1493d478c8d66c542",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
