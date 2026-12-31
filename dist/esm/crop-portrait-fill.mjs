export const name="crop-portrait-fill";
export const id="dl_d60321a48917dcfb2a15";
export const url=new URL("../icons/media/image-editing/crop-portrait/crop-portrait-fill.svg?v=40a22b77c4014e986333e87017e25b76ef6143ac64852c0b33af3709e6a11f1d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
