export const name="view-week-fill";
export const id="dl_b0f01dd73e8b770e6c49";
export const url=new URL("../icons/ui/layout-panels/view-week/view-week-fill.svg?v=0db5e58e3e1d2ebbf20da8836d0b13be07dc2e643bf6173ff0992740b1f2b984",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
