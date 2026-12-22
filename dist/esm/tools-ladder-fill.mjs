export const name="tools-ladder-fill";
export const id="dl_f31e2550e24514afb6fe";
export const url=new URL("../icons/tools-energy/hand-tools/tools-ladder/tools-ladder-fill.svg?v=91c5594158b4ebe1b623865650431669e550c684b735535ea0f98b03fdbca51c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
