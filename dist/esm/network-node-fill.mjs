export const name="network-node-fill";
export const id="dl_b45adc16bf80637aa937";
export const url=new URL("../icons/development/code/network-node/network-node-fill.svg?v=c1f665c73489198bb4a75d1adfcd5bdc3f12dcbaaa0d0eb3a9215cb7ededaf03",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
