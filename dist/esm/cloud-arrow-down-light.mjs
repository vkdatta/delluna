export const name="cloud-arrow-down-light";
export const id="dl_7d3eb078e5454a7ea355";
export const url=new URL("../icons/files-storage/cloud/cloud-arrow-down/cloud-arrow-down-light.svg?v=80eecc59ef8d9e190859fcb143ea153ebcc0cb5d26d3222c8ba98bd6b3de1eb9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
