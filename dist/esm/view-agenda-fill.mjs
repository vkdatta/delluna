export const name="view-agenda-fill";
export const id="dl_fc77f99fa44b30c72802";
export const url=new URL("../icons/ui/layout-panels/view-agenda/view-agenda-fill.svg?v=1e642177210c09707967f80f484cbfb1147a4b23b38433381ba3d691020e0210",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
