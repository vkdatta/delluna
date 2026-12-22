export const name="mobile-sensor-hi";
export const id="dl_198b0d7a48a396354926";
export const url=new URL("../icons/mobile/phone/mobile-sensor-hi/mobile-sensor-hi.svg?v=0eb498d6fe53fc9f14993635448cdc2d6b67f565ecf3230d839b2d4b8e9a3e4b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
