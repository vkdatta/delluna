export const name="download-for-offline-fill";
export const id="dl_242c9a6d2996b690484c";
export const url=new URL("../icons/files-storage/transfer-archive/download-for-offline/download-for-offline-fill.svg?v=91adbf0b1d63f8a98a9bd2c9095e23f47a7b05a04eb0b6026cfe40fdd26f4717",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
