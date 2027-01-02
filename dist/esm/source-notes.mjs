export const name="source-notes";
export const id="dl_cf20d86ef76fd9e8e4f0";
export const url=new URL("../icons/files-storage/files/source-notes/source-notes.svg?v=51750e1f1dc96cad5cf059f1f9baa4815974cfd5378085a0917c44505c626359",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
