export const name="split-horizontal-duotone";
export const id="dl_a6f3b1ed385d6aa3d669";
export const url=new URL("../icons/ui/layout-panels/split-horizontal/split-horizontal-duotone.svg?v=92c13b826f34bef4e225b8a3ab01c9d27f476e2ffeda074c55c25f1c0fbd3ade",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
