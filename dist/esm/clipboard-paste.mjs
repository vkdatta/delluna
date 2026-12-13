export const name="clipboard-paste";
export const id="dl_02c5f1b90a3e4561a6ea";
export const url=new URL("../icons/files-storage/documents-notes/clipboard-paste/clipboard-paste.svg?v=072d41821806a076d02b1ece3c535dd4294d05e7b8bb689744a5d4060afa52e8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
