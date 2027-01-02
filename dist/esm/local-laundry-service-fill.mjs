export const name="local-laundry-service-fill";
export const id="dl_74fc293713fc005e8191";
export const url=new URL("../icons/smart-home/appliances-kitchen/local-laundry-service/local-laundry-service-fill.svg?v=beea4755157f9b57e15fb17a22ae23fd91fe6a7aa797b2c462395803d77a6c76",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
