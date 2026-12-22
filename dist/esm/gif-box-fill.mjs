export const name="gif-box-fill";
export const id="dl_8b4a97e3f112ba7ee8c6";
export const url=new URL("../icons/media/video-cinema/gif-box/gif-box-fill.svg?v=d6d01d5191c724d74b082f090d2c840f1bf9ed22c980748206178d241c5c5e95",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
