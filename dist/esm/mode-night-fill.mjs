export const name="mode-night-fill";
export const id="dl_cf1363d8b7df1d22b0bf";
export const url=new URL("../icons/nature/weather/mode-night/mode-night-fill.svg?v=8e5f5ba4c8237f61bee1d7e5fee6942027fb57857c111a8425ce14edcef70eb7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
