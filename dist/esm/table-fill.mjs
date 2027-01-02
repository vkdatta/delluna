export const name="table-fill";
export const id="dl_9ea6affb94a5ab482a0f";
export const url=new URL("../icons/text-editing/tables/table/table-fill.svg?v=c5439cc3e5c53b9ed0de791987e7f7ec36d96bc706ffa426e4480774213d4994",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
