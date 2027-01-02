export const name="network-ping-fill";
export const id="dl_1a12ae426296bd79077d";
export const url=new URL("../icons/mobile/cellular-signal/network-ping/network-ping-fill.svg?v=e8fc8a53788c91b23b83869a9b5dd7fc906c531275a7545842ecb49599ad0056",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
