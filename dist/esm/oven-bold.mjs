export const name="oven-bold";
export const id="dl_0ca38e01c61648eca202";
export const url=new URL("../icons/smart-home/appliances-kitchen/oven/oven-bold.svg?v=430c68ef3e8829d1a864af82aabc29a9598b2831f2f1d8158db896af5d8ccc5d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
