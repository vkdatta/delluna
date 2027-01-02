export const name="mitre-fill";
export const id="dl_2105f5ff7bfc51f0cc56";
export const url=new URL("../icons/math/functions-calculus/mitre/mitre-fill.svg?v=21de94db8d2419b079c8ba4c91fd13ab847727a7abc60c3c7d74345ca5b1b054",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
