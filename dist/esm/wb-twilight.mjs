export const name="wb-twilight";
export const id="dl_2a7b276efcf1676c5c0d";
export const url=new URL("../icons/media/image-editing/wb-twilight/wb-twilight.svg?v=d7938667ffa1d6378553988128beb4d904af3168c0820d030ca3fcfd04551bdf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
