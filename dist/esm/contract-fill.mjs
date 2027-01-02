export const name="contract-fill";
export const id="dl_e47e07ccf7d0b073581d";
export const url=new URL("../icons/files-storage/documents-notes/contract/contract-fill.svg?v=50131ea0b9d57a4d38b11ce438f6ff234eecac6d2d620751740c6aa3d4d0d89e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
