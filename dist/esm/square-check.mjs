export const name="square-check";
export const id="dl_65a2435f246e45c595bc";
export const url=new URL("../icons/ui/selection-controls/square-check/square-check.svg?v=76ea1a0b456f5fe70c4124c9d3b23058cf5267974643e7db65c5166045e3f0ef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
