export const name="blur-medium-fill";
export const id="dl_afbc3e047a67378e1047";
export const url=new URL("../icons/media/image-editing/blur-medium/blur-medium-fill.svg?v=1b915dc66cf71f25a623e19856aeea064d78014bc237707bf6f8484d091f52b9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
