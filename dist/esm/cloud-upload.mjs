export const name="cloud-upload";
export const id="dl_9616fa44a5bc424e8487";
export const url=new URL("../icons/files-storage/cloud/cloud-upload/cloud-upload.svg?v=c743a923d7e3687b368af336e940132335fbd38ec0cdbd818a208284fb46e374",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
