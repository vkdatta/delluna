export const name="laundry-fill";
export const id="dl_8da4ab504c3c8b40d5db";
export const url=new URL("../icons/smart-home/appliances-kitchen/laundry/laundry-fill.svg?v=a91c0450727c2409bdf5cdf073690c84238a126045f3269ef59d123344526f99",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
