export const name="flash_auto-fill";
export const id="dl_5f065584b74efadd2a63";
export const url=new URL("../icons/media/image-editing/flash_auto/flash_auto-fill.svg?v=082ccb3c2280669078ccc2111dcbd669a1061c6236e1bbc9ea49bdab5f5fe3b3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
