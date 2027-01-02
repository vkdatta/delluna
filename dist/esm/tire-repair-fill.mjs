export const name="tire-repair-fill";
export const id="dl_f43e2b9491aa6acb4f6c";
export const url=new URL("../icons/transport/cars-road/tire-repair/tire-repair-fill.svg?v=334f1d50cc5669e8108d53f7af8dd57ed9e68ba07fe7b3e57b9d1e9a90bb7ca7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
