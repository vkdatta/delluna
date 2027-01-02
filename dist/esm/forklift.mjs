export const name="forklift";
export const id="dl_b4ed6a9781a396cee249";
export const url=new URL("../icons/transport/cars-road/forklift/forklift.svg?v=26e71aa2be698cdda841fcbb78aabfe41184fa9bc320d1421db70ff8f27a0927",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
