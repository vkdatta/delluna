export const name="graph-2";
export const id="dl_30571bd5b2e105c4a065";
export const url=new URL("../icons/data-charts/charts/graph-2/graph-2.svg?v=3b818befd5a01c07a5163de7bb9b5d300cda2f5092062dadf89292e1f3a6a477",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
