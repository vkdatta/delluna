export const name="sun-dim-fill";
export const id="dl_1082afcbec2c5fe4b433";
export const url=new URL("../icons/nature/weather/sun-dim/sun-dim-fill.svg?v=f2feebd73bcedacb79f0c6f51d103f60e65cff56545355c8d14dd34861f03c0e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
