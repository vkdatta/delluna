export const name="split-scene-down-fill";
export const id="dl_20c5a4647de48b0456c5";
export const url=new URL("../icons/ui/layout-panels/split-scene-down/split-scene-down-fill.svg?v=25e0f66ad492f1e319461e6f294e6e8cdae41b736f8cefc891928c74e653c55f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
