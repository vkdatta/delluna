export const name="export_notes";
export const id="dl_69c7b71a3b09595dcd84";
export const url=new URL("../icons/files-storage/transfer-archive/export_notes/export_notes.svg?v=80eb6423227b44a2c61aad8dd0173065cc7ae912a4ad2918ad744e00cbd04fc4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
