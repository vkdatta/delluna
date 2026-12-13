export const name="download-duotone";
export const id="dl_db313af344cd477d8386";
export const url=new URL("../icons/files-storage/transfer-archive/download/download-duotone.svg?v=b1c240ef1b93337ee0b985f85d0d1c9fa0e27397e3e982be91ea3b5479a91378",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
