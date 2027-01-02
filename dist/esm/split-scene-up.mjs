export const name="split-scene-up";
export const id="dl_a81bb62d4739382fbfd0";
export const url=new URL("../icons/ui/layout-panels/split-scene-up/split-scene-up.svg?v=d7d1429b7444813b2bbedacd325412b0ec672615d89054bd5e7400d3abbbfa60",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
