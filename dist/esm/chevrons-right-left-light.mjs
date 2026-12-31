export const name="chevrons-right-left-light";
export const id="dl_c66f7452f25f406b8eb7";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-right-left/chevrons-right-left-light.svg?v=faf640a2765ed5c120662191bcd5d90a203fd78556343ec21fa653e09f45d673",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
