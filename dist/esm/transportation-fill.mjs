export const name="transportation-fill";
export const id="dl_a043d5cd005e085d33da";
export const url=new URL("../icons/transport/cars-road/transportation/transportation-fill.svg?v=d408ade3a9c78201ed61f46737185cd9cc84b0118bcab1b2ddeeb194ede5a5f2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
