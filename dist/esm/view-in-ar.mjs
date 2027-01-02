export const name="view-in-ar";
export const id="dl_d77d4478646c3ad8a847";
export const url=new URL("../icons/ui/layout-panels/view-in-ar/view-in-ar.svg?v=5c0ae04bdd2b9b0cc924ca17ec9502783517423e2f8bd756e3055cddf7acc007",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
