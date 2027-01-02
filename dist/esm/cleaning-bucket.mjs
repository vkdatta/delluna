export const name="cleaning-bucket";
export const id="dl_03146a4685bd3bd8e2f7";
export const url=new URL("../icons/smart-home/appliances-kitchen/cleaning-bucket/cleaning-bucket.svg?v=27cf39f1eafa331af494f6a1d824d46d4797ece13e9b328926f1cc465ca18539",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
