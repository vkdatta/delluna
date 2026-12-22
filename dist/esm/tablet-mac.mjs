export const name="tablet-mac";
export const id="dl_4925e9f5382951c38cea";
export const url=new URL("../icons/devices/tablets-wearables/tablet-mac/tablet-mac.svg?v=ec0245c4a73e76d8e27a8c8145e6c793464417bcdc2fe80476616df7b9546b59",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
