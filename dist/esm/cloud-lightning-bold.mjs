export const name="cloud-lightning-bold";
export const id="dl_e49a3be93fb646a78d50";
export const url=new URL("../icons/nature/weather/cloud-lightning/cloud-lightning-bold.svg?v=3b93ff70b74522e04952a2d1ce2d14b3a92bcd1bf5bf1a5eba14c78f8c3d9f2f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
