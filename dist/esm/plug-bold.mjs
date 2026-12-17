export const name="plug-bold";
export const id="dl_8cca5cd2c66b4d8c8438";
export const url=new URL("../icons/tools-energy/power-electricity/plug/plug-bold.svg?v=082cd4ba74b9c8333e19ed6a45d95b3a392f9aa0cadd7fc31d4338688de90828",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
