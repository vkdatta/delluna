export const name="cable-car-light";
export const id="dl_2c10030f045f4ce9b53b";
export const url=new URL("../icons/transport/public-transit/cable-car/cable-car-light.svg?v=3f50550a099e4e79cd8953dab1e798ad08b9bfb306f75548e1ce5e6ec752e6e9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
