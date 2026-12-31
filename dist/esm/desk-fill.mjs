export const name="desk-fill";
export const id="dl_ae4d9aa89c804dae9470";
export const url=new URL("../icons/smart-home/doors-windows-furniture/desk/desk-fill.svg?v=98d3f5a6f796fdfaf2c99a52f5c8656257afd326c98d9b0fd237f5df91b35886",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
