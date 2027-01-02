export const name="view-module-fill";
export const id="dl_b75afb174baefcdaddc6";
export const url=new URL("../icons/ui/layout-panels/view-module/view-module-fill.svg?v=3dc8014e123c3afc648a5933a62163ecaed9ade08a9042c45b20faaa72427314",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
