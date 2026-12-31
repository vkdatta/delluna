export const name="vignette-2-fill";
export const id="dl_b00b473cd3d55953a365";
export const url=new URL("../icons/media/image-editing/vignette-2/vignette-2-fill.svg?v=df5203df19acac82582587280f8de885301f6607a94e39061e00d3b3d4376cf5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
