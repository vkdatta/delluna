export const name="bell-slash-duotone";
export const id="dl_a08eed4203d64bc4810c";
export const url=new URL("../icons/ui/status-alerts/bell-slash/bell-slash-duotone.svg?v=e9d4571d189423aafe0931938ff6c3fcc77fdcebad3b32cd1e3e692f0477c837",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
