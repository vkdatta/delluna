export const name="rest-area-fill";
export const id="dl_87b5d6020323563655bb";
export const url=new URL("../icons/transport/traffic-roads-fuel/rest-area/rest-area-fill.svg?v=428e6f0f16a6f4d70ff6176f9fe9f962580ae52a213d33d7295636a991f3b4c7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
