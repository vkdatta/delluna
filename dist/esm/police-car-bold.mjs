export const name="police-car-bold";
export const id="dl_dd8ce6d26166472daca4";
export const url=new URL("../icons/transport/cars-road/police-car/police-car-bold.svg?v=57c36e465d4642d768c3f39688f5a9710a6614f25875f8fc7908d07a48f45b32",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
