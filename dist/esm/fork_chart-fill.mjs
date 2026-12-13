export const name="fork_chart-fill";
export const id="dl_24c070570e9bbe959c5b";
export const url=new URL("../icons/development/version-control/fork_chart/fork_chart-fill.svg?v=078bae941f85d86d743a67df7ea9d96a4356fed5c7a50f0d73bbe235bedc7317",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
