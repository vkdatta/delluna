export const name="chair-umbrella-fill";
export const id="dl_7051761846c9fe540116";
export const url=new URL("../icons/smart-home/doors-windows-furniture/chair-umbrella/chair-umbrella-fill.svg?v=87ecefa4602ae486b77b0c6753c72aa80ce508576cadae061014b4b3ea952d7a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
