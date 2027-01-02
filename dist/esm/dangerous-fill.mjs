export const name="dangerous-fill";
export const id="dl_2149e5d3c050944bd09a";
export const url=new URL("../icons/ui/status-alerts/dangerous/dangerous-fill.svg?v=8faf468462562d92d4bea8c4e93765d46a6c9030370c28b67f00b4ddcc102f74",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
