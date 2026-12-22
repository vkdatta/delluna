export const name="jeep-thin";
export const id="dl_511c670032dc43ef8c58";
export const url=new URL("../icons/transport/cars-road/jeep/jeep-thin.svg?v=d6996bc3607263a21170a7ec1867724b383cc4c5cc68cb9d6916d5cc17db0c90",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
