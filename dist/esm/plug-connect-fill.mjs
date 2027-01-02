export const name="plug-connect-fill";
export const id="dl_63467183883d91576086";
export const url=new URL("../icons/tools-energy/power-electricity/plug-connect/plug-connect-fill.svg?v=bf7b5a31cea7f61900d25a7f3b8d94392b07ea7b1f1b5299d7bdc1f42e14cd59",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
