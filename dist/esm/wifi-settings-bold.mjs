export const name="wifi-settings-bold";
export const id="dl_2b5f9f37f7804415ad3a";
export const url=new URL("../icons/wifi-icons/wifi-settings/wifi-settings-bold.svg?v=7fef7b861bd35477d0b1b9c2f3e531bda4c20abb0c5a5649486eb78f9c235bb9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
