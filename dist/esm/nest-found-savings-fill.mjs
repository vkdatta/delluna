export const name="nest-found-savings-fill";
export const id="dl_b7cf3a3293e35996fd5c";
export const url=new URL("../icons/smart-home/nest-devices/nest-found-savings/nest-found-savings-fill.svg?v=deca534c7d8e0ac98bbbe99e6b89cf1620d36619ddfcb159b1507870ae3c0ef2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
