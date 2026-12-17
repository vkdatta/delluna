export const name="upload_file";
export const id="dl_87dd90aaf50e9c3049f7";
export const url=new URL("../icons/files-storage/transfer-archive/upload_file/upload_file.svg?v=a95370cd9f8090e8002500c780becc8096b8ca73517b7e1e473f97eb0316ca7a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
