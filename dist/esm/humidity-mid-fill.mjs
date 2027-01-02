export const name="humidity-mid-fill";
export const id="dl_3e76126001698c539b48";
export const url=new URL("../icons/smart-home/climate-hvac/humidity-mid/humidity-mid-fill.svg?v=863b9f4a5ee9fd9b3f2d678f981dac42422168640e5a48af02aad0edc2b639cf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
