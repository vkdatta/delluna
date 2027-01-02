export const name="earbuds-battery";
export const id="dl_7b0ef0c843561beefedd";
export const url=new URL("../icons/media/audio-devices-volume/earbuds-battery/earbuds-battery.svg?v=1acd07ca65b46fa15590afdb523c30d4393bfb275cb3c606454db82af8669b3c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
