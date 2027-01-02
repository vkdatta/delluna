export const name="power-input";
export const id="dl_e511836adef204f82847";
export const url=new URL("../icons/tools-energy/power-electricity/power-input/power-input.svg?v=4a62094e7e7855339e9109618a5a59470ee783e5fe6617f46a14b32a0356db23",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
