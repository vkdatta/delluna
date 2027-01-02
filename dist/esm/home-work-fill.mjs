export const name="home-work-fill";
export const id="dl_881a3e86d991798a7ca0";
export const url=new URL("../icons/maps-places/homes-houses/home-work/home-work-fill.svg?v=bb38868a6c608d6b2469790616e66e59cb061e9057f0e4844435a1d1d42bef1a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
