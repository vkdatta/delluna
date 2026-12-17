export const name="file-heart";
export const id="dl_cf9fca5bcbed4b85a798";
export const url=new URL("../icons/files-storage/files/file-heart/file-heart.svg?v=b172c89e95a5fc22441b90e986a93f7562e389b86d4534ff8dd2c04025e01ee1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
