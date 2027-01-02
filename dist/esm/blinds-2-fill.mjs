export const name="blinds-2-fill";
export const id="dl_1b0acdea81a6f3f9c972";
export const url=new URL("../icons/smart-home/doors-windows-furniture/blinds-2/blinds-2-fill.svg?v=f7f3b0067447d84328fd121d3b5a8618af7f8f54346e6202dd9ce060977f7578",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
