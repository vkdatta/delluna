export const name="view-day-fill";
export const id="dl_ce7d4cec097338dcbed3";
export const url=new URL("../icons/ui/layout-panels/view-day/view-day-fill.svg?v=53f8a9e968ad7bf6872280de93e2afb8b82700702618afd7d0676907be266315",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
