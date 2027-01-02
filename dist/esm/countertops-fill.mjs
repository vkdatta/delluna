export const name="countertops-fill";
export const id="dl_e39d90f00f530eaa3fc0";
export const url=new URL("../icons/smart-home/appliances-kitchen/countertops/countertops-fill.svg?v=03f05cd3ba1e3626cfb0764db18b52e488b784df999302fe48c0381a270d7aab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
