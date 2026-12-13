export const name="download-simple-bold";
export const id="dl_725e12e0f2b34e518221";
export const url=new URL("../icons/files-storage/transfer-archive/download-simple/download-simple-bold.svg?v=3ca0b8bba15633eb29f9818fe3670d6438bcbc897649c767e491a411e696e2d3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
