export const name="rainy";
export const id="dl_882bc86dadbc8f9397b5";
export const url=new URL("../icons/nature/weather/rainy/rainy.svg?v=20b0e8637276c866953f42b5ff1512f7786461424bebc462511d5c606a85480e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
