export const name="angle-lucide";
export const id="dl_245d6e9f0e8a45e88d4b";
export const url=new URL("../icons/shapes/geometry-vector/angle-lucide/angle-lucide.svg?v=15ba20ee0e326d3b8beedd5ac67ed9a237c070337aa185248e4bb47a4870d050",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
