export const name="cloud-arrow-up-thin";
export const id="dl_3b4ed474209c4d009191";
export const url=new URL("../icons/files-storage/cloud/cloud-arrow-up/cloud-arrow-up-thin.svg?v=50592446e93b7c4f44b0a366ad29b566f51a152ffed7609fc7e251a3508d8b7e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
