export const name="clipboard-check";
export const id="dl_16f82d082e5a4012b382";
export const url=new URL("../icons/files-storage/documents-notes/clipboard-check/clipboard-check.svg?v=f8a2c7fb3416eeafd39535d497c5e12ee55bdd0ce7059babf8f8d0391ca0da8f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
