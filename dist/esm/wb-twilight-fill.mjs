export const name="wb-twilight-fill";
export const id="dl_3ad486884c35a262a5a2";
export const url=new URL("../icons/media/image-editing/wb-twilight/wb-twilight-fill.svg?v=171fb11faff0bb755eab92c9745598a2b4713c7a0571b3019e67d533906f4c51",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
