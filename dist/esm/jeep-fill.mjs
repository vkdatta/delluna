export const name="jeep-fill";
export const id="dl_af2054b0315d4122b700";
export const url=new URL("../icons/transport/cars-road/jeep/jeep-fill.svg?v=c6e5b2fa5d4aba67e5b2286938b79983b9c40057332b114fc9d0c4067fa6b605",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
