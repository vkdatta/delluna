export const name="tatami-seat-fill";
export const id="dl_ba9565c4cb854120937d";
export const url=new URL("../icons/transport/cars-road/tatami-seat/tatami-seat-fill.svg?v=ae2ca3c25b551cb2722bb5d7d06166ddf6ec2d2cf5595937096c1a91b77585ba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
