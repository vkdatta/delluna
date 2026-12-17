export const name="fire-truck";
export const id="dl_2ff1b344baa6424185c8";
export const url=new URL("../icons/transport/cars-road/fire-truck/fire-truck.svg?v=9b679f611e881d7779aacef00a528ae21401d65921db27c2f2c017f746076457",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
