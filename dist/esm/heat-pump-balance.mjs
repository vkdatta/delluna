export const name="heat-pump-balance";
export const id="dl_7a7be6d82ef3203ca7b0";
export const url=new URL("../icons/smart-home/climate-hvac/heat-pump-balance/heat-pump-balance.svg?v=e2766d36e56ccad770bfbe11ed0248d1109d1d5b72dc9b8c23318e54e2f9cab1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
