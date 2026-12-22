export const name="sd-fill";
export const id="dl_eac05cd920cd326d6792";
export const url=new URL("../icons/files-storage/databases-drives/sd/sd-fill.svg?v=8dafe5fda824daf75fc7cc1bab051c184cfa9c6d16d6f47a301f8d22561cb1a0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
