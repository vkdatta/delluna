export const name="view-kanban-fill";
export const id="dl_38ff9f352cdefb9cbd52";
export const url=new URL("../icons/ui/layout-panels/view-kanban/view-kanban-fill.svg?v=5201b1076b2b87851bc6e8dede68f8e7f621d9f7fb08b2c705ad0237c8f248c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
