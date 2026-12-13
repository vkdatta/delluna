export const name="flight_takeoff";
export const id="dl_db230e779697adfeb872";
export const url=new URL("../icons/transport/air-sea/flight_takeoff/flight_takeoff.svg?v=9a2417ea876de63a04327804fd32bfb4c2a744687c42588cb5b3d852d525ce92",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
