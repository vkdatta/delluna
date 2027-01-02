export const name="switch";
export const id="dl_143c855a2adfdecfbd11";
export const url=new URL("../icons/ui/selection-controls/switch/switch.svg?v=c9b5e9d6fc19834e6833e6bac050bbc8b6108c0dbae3f6c428c638cfaf2fb985",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
