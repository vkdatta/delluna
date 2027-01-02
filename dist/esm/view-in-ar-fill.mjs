export const name="view-in-ar-fill";
export const id="dl_8268fc232de2543af274";
export const url=new URL("../icons/ui/layout-panels/view-in-ar/view-in-ar-fill.svg?v=f4bebc6ab047866f613b0241d67420f6fb525e1483704f4c9ca5f5edce3a7277",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
