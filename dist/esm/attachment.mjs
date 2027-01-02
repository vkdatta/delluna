export const name="attachment";
export const id="dl_65e1c1fbb09b65b4d4bc";
export const url=new URL("../icons/files-storage/transfer-archive/attachment/attachment.svg?v=5d6fa467b4d457f42f59ed93964fe53e0aace3d90032efe103dc10733444cf2f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
