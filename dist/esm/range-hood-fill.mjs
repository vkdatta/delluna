export const name="range-hood-fill";
export const id="dl_5f5aca1791d124301dcd";
export const url=new URL("../icons/smart-home/appliances-kitchen/range-hood/range-hood-fill.svg?v=15670be11f90142ce14ee577d8cdee949866dad854df3454ac5b1c4613496981",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
