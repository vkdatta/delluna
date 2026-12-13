export const name="android_cell_5_bar_plus-fill";
export const id="dl_8c30278aa6f33313085c";
export const url=new URL("../icons/mobile/cellular-signal/android_cell_5_bar_plus/android_cell_5_bar_plus-fill.svg?v=08430d6cf53847cee5bb5dc0709d1a30ccb4ff3dcd88b816dd145ec0c5dc2c66",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
