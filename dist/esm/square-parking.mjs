export const name="square-parking";
export const id="dl_171a3e7863f24ede8f19";
export const url=new URL("../icons/transport/cars-road/square-parking/square-parking.svg?v=b6e32b62281fbe2929a9f82da7f1ada7eec2b50f859bf3866250c852ed4fd757",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
