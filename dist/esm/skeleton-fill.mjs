export const name="skeleton-fill";
export const id="dl_bb7f6b15a20e77302234";
export const url=new URL("../icons/people/body-demographics/skeleton/skeleton-fill.svg?v=7a55d469cea201c9a19f91ebfb20cfaad44fb0446e1d056c8112bac6ee26be92",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
