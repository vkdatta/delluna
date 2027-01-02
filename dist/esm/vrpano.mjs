export const name="vrpano";
export const id="dl_5fedeaeacea9187be806";
export const url=new URL("../icons/devices/tablets-wearables/vrpano/vrpano.svg?v=5c26dbe68b3510fbb86effa0cb36e57b48188a9d9b1d17dbc05f200b8a34a492",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
