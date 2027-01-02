export const name="two-wheeler";
export const id="dl_98e87284f153ae8f0e7e";
export const url=new URL("../icons/transport/cars-road/two-wheeler/two-wheeler.svg?v=d1bebb00822c750e4c2f43aaed668e7d12405135a47f6f787eba173d90efafce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
