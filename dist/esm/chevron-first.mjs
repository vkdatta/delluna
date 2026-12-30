export const name="chevron-first";
export const id="dl_1f18f8eb418e4569ace8";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-first/chevron-first.svg?v=d0e8214ac2608e93feefafe84e50a51cdf661fc18ba97950d3e070fce28f555c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
