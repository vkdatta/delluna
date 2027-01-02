export const name="front-loader";
export const id="dl_330d3b77a298c87adf78";
export const url=new URL("../icons/transport/cars-road/front-loader/front-loader.svg?v=e89014b381a8d479381fdb8de7e440e6ba15d7a348239bdd4f6c97246f719fdf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
