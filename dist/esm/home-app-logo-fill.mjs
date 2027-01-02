export const name="home-app-logo-fill";
export const id="dl_7bebdc2e57a555cd7906";
export const url=new URL("../icons/brands/logos/home-app-logo/home-app-logo-fill.svg?v=11622c30ec727f0a2ad24a49ab10d3998a5080ed50d66a1da4815779a0515c24",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
