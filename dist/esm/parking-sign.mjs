export const name="parking-sign";
export const id="dl_8ad483aa1514649ec4ab";
export const url=new URL("../icons/transport/cars-road/parking-sign/parking-sign.svg?v=721b00b0e2bdf0a39460ad525c39a6d9f0070c1d4b08eb252a16ae14fee4a914",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
