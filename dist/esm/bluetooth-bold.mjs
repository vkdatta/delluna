export const name="bluetooth-bold";
export const id="dl_a182070cefc7464590a9";
export const url=new URL("../icons/mobile/connectivity/bluetooth/bluetooth-bold.svg?v=d02c7e82f6f1dc3d574b717d7cc209fc6b0589287a54d5ca9f5063b132c0ffe1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
