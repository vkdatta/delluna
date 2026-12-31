export const name="solo-dining-fill";
export const id="dl_8f005300ba2023471642";
export const url=new URL("../icons/food-drink/food/solo-dining/solo-dining-fill.svg?v=15e612873089e8a5a75dd2fe3796df03018224806401591a5ec034449b297dbc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
