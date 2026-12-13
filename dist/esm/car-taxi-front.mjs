export const name="car-taxi-front";
export const id="dl_5b980de3ac9147c799c4";
export const url=new URL("../icons/transport/cars-road/car-taxi-front/car-taxi-front.svg?v=16bdd34bd1640fcd094c1404a5049b52af3ed4188f5dabae6fe42432b5184d6c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
