export const name="bag-duotone";
export const id="dl_2bc794d046b34279827d";
export const url=new URL("../icons/finance-commerce/shopping-retail/bag/bag-duotone.svg?v=faedccfa5b4040e6c12a1e534dcad6083c30be06dc00d3a152c87356ab61b1fa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
