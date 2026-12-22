export const name="chair-counter-fill";
export const id="dl_782b3d71310ba5409ce7";
export const url=new URL("../icons/smart-home/doors-windows-furniture/chair-counter/chair-counter-fill.svg?v=32d408d54d633b6177a4570196ee345e334a10dcacaaf20eb820d91e45383045",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
