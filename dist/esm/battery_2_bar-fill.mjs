export const name="battery_2_bar-fill";
export const id="dl_ddf527b6dc64e10dfc6a";
export const url=new URL("../icons/mobile/battery/battery_2_bar/battery_2_bar-fill.svg?v=fe94fe9a8d61b7a4474890b5a710f1a1d105df4cc92232811414c9f79298d7f6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
