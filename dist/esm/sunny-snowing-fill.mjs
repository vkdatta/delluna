export const name="sunny-snowing-fill";
export const id="dl_033723b677c6b8a5c673";
export const url=new URL("../icons/nature/weather/sunny-snowing/sunny-snowing-fill.svg?v=2a557e978abaa40cdb4bf4521dfc0a35dc36bad383a3900f2100a9af77b30ddb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
