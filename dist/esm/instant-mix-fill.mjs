export const name="instant-mix-fill";
export const id="dl_9c6f9dc033d00d47dbd1";
export const url=new URL("../icons/media/music-audio/instant-mix/instant-mix-fill.svg?v=1da1d7e26860ef8a41c98dc8fca9fa40cec432a0b58fd734a51bc8a3957e9b9d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
