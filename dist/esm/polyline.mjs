export const name="polyline";
export const id="dl_6d17f0ec459483329906";
export const url=new URL("../icons/shapes/geometry-vector/polyline/polyline.svg?v=c6c9bda733fedcb9537ef51a90be378f5dac8dee1b11203c6496171f4eafd698",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
