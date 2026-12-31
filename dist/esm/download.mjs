export const name="download";
export const id="dl_276c17f5a91c18895f3d";
export const url=new URL("../icons/files-storage/transfer-archive/download/download.svg?v=9f557c3f0e88288fd9cab1eec4752a52dec30f109751572b91aad3ea320e2013",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
