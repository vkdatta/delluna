export const name="rug-duotone";
export const id="dl_bb07e13596794ba5b213";
export const url=new URL("../icons/smart-home/doors-windows-furniture/rug/rug-duotone.svg?v=f56a2d54f1303bf743ba27bd7231a5434e5a19c51f9dd8a4bd617bbba14de4b5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
