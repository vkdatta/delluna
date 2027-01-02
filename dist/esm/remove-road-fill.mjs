export const name="remove-road-fill";
export const id="dl_3daa43d6d3620ff00a32";
export const url=new URL("../icons/transport/traffic-roads-fuel/remove-road/remove-road-fill.svg?v=0cdd06d87aa64551924dab31dc188ab35494d486c39d46a392229d671260a34c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
