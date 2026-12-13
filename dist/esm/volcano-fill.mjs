export const name="volcano-fill";
export const id="dl_d71536f3875f94309c11";
export const url=new URL("../icons/nature/space-landscape-fire/volcano/volcano-fill.svg?v=8e6e9311d664bac425d9989c2d6a6dcd07a9869b0d7dc532c76a352b77d68dc5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
