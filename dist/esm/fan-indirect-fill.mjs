export const name="fan-indirect-fill";
export const id="dl_35e9e12360f63b8cffaf";
export const url=new URL("../icons/smart-home/climate-hvac/fan-indirect/fan-indirect-fill.svg?v=c4479f66f9d858b3370603740aa22b88f6814211da9824692abbe4b81ae51bdc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
