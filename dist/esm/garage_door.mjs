export const name="garage_door";
export const id="dl_0f852642f9e335a049a6";
export const url=new URL("../icons/smart-home/doors-windows-furniture/garage_door/garage_door.svg?v=973f48b66bb2d8ab2be2305de7fc2ca978cf9aa0553a85cbd77098730356c377",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
