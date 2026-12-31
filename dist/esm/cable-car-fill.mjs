export const name="cable-car-fill";
export const id="dl_3c47ab80218e4d78969c";
export const url=new URL("../icons/transport/public-transit/cable-car/cable-car-fill.svg?v=8d50c374e8707be2c2863b11d5a4cd013c1aafd8c400703201a5fc45dbee99ff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
