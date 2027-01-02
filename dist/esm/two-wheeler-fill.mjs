export const name="two-wheeler-fill";
export const id="dl_8f06d330e70e95630e6d";
export const url=new URL("../icons/transport/cars-road/two-wheeler/two-wheeler-fill.svg?v=f73ba84737880de3a9d6184b05afce6520800b9cb58c7d1f8dbc3b6cffe2e41b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
