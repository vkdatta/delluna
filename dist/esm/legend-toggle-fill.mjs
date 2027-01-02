export const name="legend-toggle-fill";
export const id="dl_f844381e7a0d33da0c9c";
export const url=new URL("../icons/ui/selection-controls/legend-toggle/legend-toggle-fill.svg?v=0e152895e10f2f506fb2a0c3ccf8f688067d59d3889e3110e85af0ce5b0ca81c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
