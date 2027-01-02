export const name="ar-stickers";
export const id="dl_fdea013b503e42b46c2f";
export const url=new URL("../icons/devices/tablets-wearables/ar-stickers/ar-stickers.svg?v=def8d81e936fb8ed2cb09e02d3c14c8691b90670cf70634da4eb9e0cae7d7f28",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
