export const name="newspaper-fill";
export const id="dl_e76fa77614e14ec4939f";
export const url=new URL("../icons/files-storage/documents-notes/newspaper/newspaper-fill.svg?v=0ef3aa31d14d9a103b8f10af48707520216608dbda84d2a9d07d4af3ae347652",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
