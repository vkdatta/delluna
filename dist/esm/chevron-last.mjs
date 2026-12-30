export const name="chevron-last";
export const id="dl_5a08b9a6a63542cd9512";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-last/chevron-last.svg?v=581881f62b43106a425ed390a1e7dbe3b87544d769ea39a8da478e5db0b74d06",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
