export const name="crown-cross-bold";
export const id="dl_d0bb581bbf30449485e5";
export const url=new URL("../icons/leisure/fashion/crown-cross/crown-cross-bold.svg?v=0421bcfd224b5f8db67b2f4957bb10d000606e60e41193c6c391daefc990ab1d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
