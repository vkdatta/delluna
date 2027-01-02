export const name="vignette-2-fill";
export const id="dl_b00b473cd3d55953a365";
export const url=new URL("../icons/media/image-editing/vignette-2/vignette-2-fill.svg?v=78678cf748fed1dd8e34f018e8a4ae8fc7f62ffa6197bbe285bd8b4c74cc2612",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
