export const name="door";
export const id="dl_a30e4e65e2f747e29528";
export const url=new URL("../icons/smart-home/doors-windows-furniture/door/door.svg?v=7b04bccfa75d52069a67150e601fa96053cdc02d9f61e7c439a7a7151755d8ba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
