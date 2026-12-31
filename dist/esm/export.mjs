export const name="export";
export const id="dl_004b39763dfe436aadb0";
export const url=new URL("../icons/files-storage/transfer-archive/export/export.svg?v=b3323cae86c93d7a4d344e921dc1500f97a73c66e5d9f0e6c46aab64e4a6f616",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
