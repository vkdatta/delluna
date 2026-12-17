export const name="save-check";
export const id="dl_de00a7005192403f8628";
export const url=new URL("../icons/files-storage/transfer-archive/save-check/save-check.svg?v=eb05dc276b4b1b545f2b1ac7cb85b57ffd3314083c2aff1e7c0d30434d97d0ff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
