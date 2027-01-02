export const name="king-bed-fill";
export const id="dl_59fc41c3999289cab091";
export const url=new URL("../icons/smart-home/doors-windows-furniture/king-bed/king-bed-fill.svg?v=9b8b79854b4ed8a1fe41b29008ced467a49564e4e5e4f998477f20079ff38b52",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
