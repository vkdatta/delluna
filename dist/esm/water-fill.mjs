export const name="water-fill";
export const id="dl_ca41aa7ae89669a8e06a";
export const url=new URL("../icons/nature/weather/water/water-fill.svg?v=d61f4c404d13349d3dced25979003a5828120463569602d9971f1f43ca3423da",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
