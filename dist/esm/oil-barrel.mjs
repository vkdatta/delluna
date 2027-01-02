export const name="oil-barrel";
export const id="dl_9ddc7a36fe50b8e41b11";
export const url=new URL("../icons/tools-energy/hand-tools/oil-barrel/oil-barrel.svg?v=93138d715408983c634d4f49fb02a0a19743bd50174740fb3f42b72519d437cf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
