export const name="kanban-thin";
export const id="dl_32e8cf52a8764dd4a209";
export const url=new URL("../icons/ui/layout-panels/kanban/kanban-thin.svg?v=1382d5a209d9d2201017a5aa1a8a0cae0822726280699aaa5e9ca28d91e51655",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
