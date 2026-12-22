export const name="battery-android-frame-4-fill";
export const id="dl_ba47f74406ad76bc8e6b";
export const url=new URL("../icons/mobile/battery/battery-android-frame-4/battery-android-frame-4-fill.svg?v=dd15611f3edf8ca05d0c5aaababfd4e92632ef4df2f1dc8e1de853f442b6b303",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
