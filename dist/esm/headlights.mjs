export const name="headlights";
export const id="dl_8db3ffee892b49bda48a";
export const url=new URL("../icons/transport/cars-road/headlights/headlights.svg?v=0af8dde5f5eec97fe75f52ae55437e943ba0bba51ef37a183a62a94c753e2f05",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
