export const name="table_edit-fill";
export const id="dl_880ee70c9bff23d90c54";
export const url=new URL("../icons/text-editing/tables/table_edit/table_edit-fill.svg?v=becce759f634fe5ada07fdb8c1560f04498927b7be8b07a2d7f1ee4900e6cc7d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
