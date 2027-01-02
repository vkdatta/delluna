export const name="wb-iridescent";
export const id="dl_9d712022123ca2769952";
export const url=new URL("../icons/media/image-editing/wb-iridescent/wb-iridescent.svg?v=0e35070eae0d2e8e162b140968c496028f57fe6b1a30338c4d464e247c3140e7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
