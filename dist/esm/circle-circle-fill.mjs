export const name="circle-circle-fill";
export const id="dl_1e8a3a0c9015b3a421d8";
export const url=new URL("../icons/shapes/basic-shapes/circle-circle/circle-circle-fill.svg?v=62c961f2b6c4961cbccfac369dc35cd956add2338dfc18994819cd7d9abd9433",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
