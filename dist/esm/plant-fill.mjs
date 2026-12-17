export const name="plant-fill";
export const id="dl_ae5ab8a9d4c64d5e8449";
export const url=new URL("../icons/nature/plants-trees/plant/plant-fill.svg?v=5e01035baffa94fd79f61bc5862623adf2eca12acec37d69ad1ef465e646f12c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
