export const name="vpn-lock-fill";
export const id="dl_48ba5f2c2ba183d0c483";
export const url=new URL("../icons/mobile/connectivity/vpn-lock/vpn-lock-fill.svg?v=866225481222d4c9b9e4fd5555361fe73edec2f9de2655f0edb53cd0b59201b2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
