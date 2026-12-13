export const name="battery-plus";
export const id="dl_3903c03003ad4359b00a";
export const url=new URL("../icons/mobile/battery/battery-plus/battery-plus.svg?v=7dafefb5a5db0cb58063a9fd4ea16e23d456b0899a04d2f9ec5d7b51a9a3a2bf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
