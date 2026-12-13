export const name="android_cell_4_bar-fill";
export const id="dl_5deb93cee1df930f4d9c";
export const url=new URL("../icons/mobile/cellular-signal/android_cell_4_bar/android_cell_4_bar-fill.svg?v=3eea6b80bebefc91a06dc477801d1aa086f52b58c2e5d9c0c945f6fccb1e243a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
