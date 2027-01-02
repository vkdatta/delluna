export const name="route-fill";
export const id="dl_92999525b1f51f58a024";
export const url=new URL("../icons/maps-places/navigation-compass/route/route-fill.svg?v=bc03cae72063fc564cb1e861607719298a360dc1a682801b384b7bd059847154",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
