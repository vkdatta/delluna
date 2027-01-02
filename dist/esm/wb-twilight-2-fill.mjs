export const name="wb-twilight-2-fill";
export const id="dl_6d0edce46ddaabe81403";
export const url=new URL("../icons/media/image-editing/wb-twilight-2/wb-twilight-2-fill.svg?v=a62ed2f11997c6a95174416ce97128c5e79962c6f32a8545cb666042d3d752f8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
