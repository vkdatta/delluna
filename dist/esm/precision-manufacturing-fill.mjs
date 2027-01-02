export const name="precision-manufacturing-fill";
export const id="dl_f8cb55e24456d7c0985f";
export const url=new URL("../icons/tools-energy/hand-tools/precision-manufacturing/precision-manufacturing-fill.svg?v=a78dd4e252c9c7f51ed9265039b28d19f619bd63741c2b26e8b5d432930707cc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
