export const name="water-lux-fill";
export const id="dl_12a4fde2e6656f16cdf9";
export const url=new URL("../icons/nature/weather/water-lux/water-lux-fill.svg?v=b52d1899cb48991c80ebc503a5da0a85fe34d71eb7a500d9cb4f81cfdc4630b8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
