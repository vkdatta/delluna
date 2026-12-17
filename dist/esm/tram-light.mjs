export const name="tram-light";
export const id="dl_aa246bf93a8e75b9a1f9";
export const url=new URL("../icons/transport/public-transit/tram/tram-light.svg?v=f6f0bf7cb89bc248181e92208106001c1e38723452799ee25f771fe032a9e544",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
