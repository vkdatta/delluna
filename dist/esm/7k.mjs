export const name="7k";
export const id="dl_c62af9560cdd57919c12";
export const url=new URL("../icons/media/video-resolution/7k/7k.svg?v=22ecb14da818465e731816c223b9885d302f27e470678bf1e3d94cb184635850",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
