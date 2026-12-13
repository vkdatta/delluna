export const name="top_panel_open-fill";
export const id="dl_5b64e2b79760106aadd5";
export const url=new URL("../icons/ui/layout-panels/top_panel_open/top_panel_open-fill.svg?v=a4367031cb3e7a7596a70661758280d2d02f7a3e60b982ede235b149de0dd399",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
