export const name="expansion-panels";
export const id="dl_5bd881368f470f1b55cd";
export const url=new URL("../icons/ui/layout-panels/expansion-panels/expansion-panels.svg?v=be558d9018962c37d56240cb919b7b75a7d016f149327ea9220b486d226e5d51",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
