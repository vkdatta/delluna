export const name="wind-power-fill";
export const id="dl_70f3cadbf059936aa934";
export const url=new URL("../icons/tools-energy/power-electricity/wind-power/wind-power-fill.svg?v=abfc58f2adabc0fed4ed55bad08f3350826c292d5bdd748b3791d787f89c8419",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
