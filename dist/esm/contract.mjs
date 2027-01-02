export const name="contract";
export const id="dl_53b950d36aac3f7fd2c1";
export const url=new URL("../icons/files-storage/documents-notes/contract/contract.svg?v=29b3b22723e8e94a6701c07cbe8bb224b289abee62442b8f94937b131e7157e9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
