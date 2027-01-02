export const name="theaters";
export const id="dl_e14bb8605aa5d43681f5";
export const url=new URL("../icons/media/video-cinema/theaters/theaters.svg?v=d8c3b6f4ef45b44177dc9f972df8e2d1a3b9f37fe6a630238af23aad6b23b443",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
