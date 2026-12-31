export const name="gif-bold";
export const id="dl_5820332f3b9046d59f15";
export const url=new URL("../icons/media/video-cinema/gif/gif-bold.svg?v=cbdd66cdfbe9f084d2ecc7e7a27686830b5230cc0a18f9765fb9c147ac8e0647",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
