export const name="motorcycle";
export const id="dl_dd37ed162c9645779556";
export const url=new URL("../icons/transport/cars-road/motorcycle/motorcycle.svg?v=984ece942155405c6578eb78b322e74e9ba5d89618d19441f18577a56f3118be",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
