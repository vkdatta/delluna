export const name="wifi-settings-light";
export const id="dl_202cd28af1d549829b3b";
export const url=new URL("../icons/wifi-icons/wifi-settings/wifi-settings-light.svg?v=ea25771f1ef4cac7d8b292786f3a466f4e31d927f5900483bbee7d89c0c4a67f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
