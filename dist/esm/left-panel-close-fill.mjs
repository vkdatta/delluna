export const name="left-panel-close-fill";
export const id="dl_29c053b717b49a5d0513";
export const url=new URL("../icons/ui/layout-panels/left-panel-close/left-panel-close-fill.svg?v=3cf873cae59da5671239d7978ef1597022e03c3ce26c4c0bd3df5e0737560003",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
