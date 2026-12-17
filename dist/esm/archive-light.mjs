export const name="archive-light";
export const id="dl_81cea3f28d0a49218f59";
export const url=new URL("../icons/files-storage/transfer-archive/archive/archive-light.svg?v=4d200d0bb04c9805c9e9673409ce4904320b7fc695de983468449027fcf6564f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
