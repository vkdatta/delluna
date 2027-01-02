export const name="device-band-fill";
export const id="dl_cdccfc41d002bbb82f22";
export const url=new URL("../icons/devices/tablets-wearables/device-band/device-band-fill.svg?v=fefc9b958e2c291893055e764ba84c2817d3bc5ae9811a9e0e81809d9391f898",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
