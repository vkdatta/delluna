export const name="plugs-connected-bold";
export const id="dl_e89ea443828946c6b2d7";
export const url=new URL("../icons/tools-energy/power-electricity/plugs-connected/plugs-connected-bold.svg?v=75e426fd01c5feeb1e3067908cc9f81b7d1fa09b201236706d6f03783cf1d5f1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
