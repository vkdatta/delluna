export const name="close-fill";
export const id="dl_1c2c5794d48d5c2af38d";
export const url=new URL("../icons/files-storage/files/icons-svg/close/close-fill.svg?v=dc31d1bdc771d01ef9d4f2d195efe8334eeb54124a6ce8bbb0ed1df22c103a50",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
