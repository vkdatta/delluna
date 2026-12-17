export const name="wifi-exclamation-thin";
export const id="dl_c195a0a0d3b249f7a051";
export const url=new URL("../icons/wifi-icons/wifi-exclamation/wifi-exclamation-thin.svg?v=d0bbcd2731745d1e53e52d4994a91c64aa289932769f151b80ea644968e0a767",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
