export const name="flash-auto";
export const id="dl_cac73c71a22ee1356fe8";
export const url=new URL("../icons/media/image-editing/flash-auto/flash-auto.svg?v=21cbb4f8b650f1e962dacbd1dc1401ae3f39714f23faaf6c79ad3d06e13a793f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
