export const name="dock-to-bottom-fill";
export const id="dl_2c24d62751d97159e610";
export const url=new URL("../icons/devices/peripherals/dock-to-bottom/dock-to-bottom-fill.svg?v=3ee9376f115b547b8ac6ac8f33e9593907e44f05571d7fd2a68a01e1d1a51d30",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
