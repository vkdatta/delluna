export const name="shutter-speed";
export const id="dl_5fd7e9aec2ae7e694049";
export const url=new URL("../icons/media/photography-camera/shutter-speed/shutter-speed.svg?v=dc540c49e01a67b4cabf1a4ff1a9b043e0da46111f2fe5c07bed2756a71e312d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
