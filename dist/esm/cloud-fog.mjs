export const name="cloud-fog";
export const id="dl_dcad400f654149b5bb8d";
export const url=new URL("../icons/nature/weather/cloud-fog/cloud-fog.svg?v=e549d340ab4a6d95e7cb2282c0556900abb3d8091051fa3ebd035d2b733758b6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
