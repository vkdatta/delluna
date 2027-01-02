export const name="view-column";
export const id="dl_95185c3174c53ee3a967";
export const url=new URL("../icons/ui/layout-panels/view-column/view-column.svg?v=1bba8dac1e9bc0fda2257bf95628dbfc7dcfb7fe82a9c785559874e976dde2ac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
