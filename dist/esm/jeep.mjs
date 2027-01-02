export const name="jeep";
export const id="dl_af64b51e0062469caaf5";
export const url=new URL("../icons/transport/cars-road/jeep/jeep.svg?v=3d966f1327e7357c3b30b95447de33e3bb8fb3786fc2af862e8cf342e7f5cf5a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
