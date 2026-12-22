export const name="trolley-cable-car";
export const id="dl_46d0846c218a52518d61";
export const url=new URL("../icons/transport/public-transit/trolley-cable-car/trolley-cable-car.svg?v=d4a92235e056d3e8aa4a38a04ef3ef88e847de195b847d349cbcd67664dc935a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
