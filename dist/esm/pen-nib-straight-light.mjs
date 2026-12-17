export const name="pen-nib-straight-light";
export const id="dl_e8eea3ad23c74f96aa36";
export const url=new URL("../icons/drawing-design/drawing-tools/pen-nib-straight/pen-nib-straight-light.svg?v=26d3a0d5a6bfa669fee29db92c47bd8273281719c59207612d5f47ef6489ae4b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
