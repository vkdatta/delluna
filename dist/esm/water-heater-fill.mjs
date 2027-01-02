export const name="water-heater-fill";
export const id="dl_352b94b5bc2e3a00f683";
export const url=new URL("../icons/smart-home/appliances-kitchen/water-heater/water-heater-fill.svg?v=6216e934d4dfffde1d99b66c1cf5e13ff341ac88fe0859692d6d858f487727ed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
