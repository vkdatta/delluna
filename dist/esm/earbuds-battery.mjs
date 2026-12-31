export const name="earbuds-battery";
export const id="dl_7b0ef0c843561beefedd";
export const url=new URL("../icons/media/audio-devices-volume/earbuds-battery/earbuds-battery.svg?v=89ea4362a4e15364db9fdd06f61be19f5b5d22bf15b4a449e71dfd716fbd475e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
