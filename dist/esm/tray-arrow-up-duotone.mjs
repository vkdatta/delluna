export const name="tray-arrow-up-duotone";
export const id="dl_f4576b4bcfb7e73065c6";
export const url=new URL("../icons/files-storage/documents-notes/tray-arrow-up/tray-arrow-up-duotone.svg?v=5adbfa22ab1720eb192bd4d73acb0bb503b73dbebac6b4a56ce9bad4412f26d0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
