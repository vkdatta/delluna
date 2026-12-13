export const name="kanban-fill";
export const id="dl_86d17025b72241649814";
export const url=new URL("../icons/ui/layout-panels/kanban/kanban-fill.svg?v=62d793b4698171c55f4aed28209e1c0ec9e5cb19cb48e293516114112efc2fa4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
