export const name="graph-1-fill";
export const id="dl_8343903043c115518836";
export const url=new URL("../icons/data-charts/charts/graph-1/graph-1-fill.svg?v=2645dfb532d7bb910c9320300bd312eaf866b5149865162c9219e9befb65c311",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
