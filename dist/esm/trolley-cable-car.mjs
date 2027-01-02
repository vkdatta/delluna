export const name="trolley-cable-car";
export const id="dl_46d0846c218a52518d61";
export const url=new URL("../icons/transport/public-transit/trolley-cable-car/trolley-cable-car.svg?v=2099c69b1b92425c9ee241ac61bf644bd6d495adb320ecd24f49e1890e320ae3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
