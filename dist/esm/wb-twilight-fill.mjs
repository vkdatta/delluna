export const name="wb-twilight-fill";
export const id="dl_3ad486884c35a262a5a2";
export const url=new URL("../icons/media/image-editing/wb-twilight/wb-twilight-fill.svg?v=b76b53d5c7596348414844c32897f0c80ba4b04eecc7aa71b35a543bbce815b4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
