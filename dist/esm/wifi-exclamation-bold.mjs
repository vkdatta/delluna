export const name="wifi-exclamation-bold";
export const id="dl_d8176dfef0df440aad36";
export const url=new URL("../icons/wifi-icons/wifi-exclamation/wifi-exclamation-bold.svg?v=f548745799e3fb088240de0280c8418937bca0e474d5c32b6c6ed4377f558e1f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
