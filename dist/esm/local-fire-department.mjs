export const name="local-fire-department";
export const id="dl_f073db3a158a75a7509a";
export const url=new URL("../icons/nature/space-landscape-fire/local-fire-department/local-fire-department.svg?v=8b2e02b37e738339bfb65b3c6afb3e5697ff484f2ace177ab7354f1ad1334c76",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
