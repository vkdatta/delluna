export const name="steering-wheel-thin";
export const id="dl_73cf23c9d99f2860bec5";
export const url=new URL("../icons/transport/cars-road/steering-wheel/steering-wheel-thin.svg?v=56487afa6ae1a1ed18b16457dfb38aa46b0f9b73723dc91e213d577a56bb613d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
