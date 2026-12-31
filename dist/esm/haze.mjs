export const name="haze";
export const id="dl_65cae4dd309e4965aa84";
export const url=new URL("../icons/nature/weather/haze/haze.svg?v=cf53cea1aa084f94adb5dfb7555b2d80c4fc3972c35bee6b092e4e8a28d124e3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
