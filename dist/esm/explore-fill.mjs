export const name="explore-fill";
export const id="dl_bc9453c9f85b353e6ee5";
export const url=new URL("../icons/maps-places/navigation-compass/explore/explore-fill.svg?v=6eb693f8088aca3585d173fffe1591939cd729f89fc66efb390436c86ada2cb2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
