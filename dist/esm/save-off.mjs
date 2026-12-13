export const name="save-off";
export const id="dl_3f8f55d88d044b498ab4";
export const url=new URL("../icons/files-storage/transfer-archive/save-off/save-off.svg?v=07f34f909c83aaccde92556e8caa9b8f381cb0e908bfafea9d14e1c7c450c7f0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
