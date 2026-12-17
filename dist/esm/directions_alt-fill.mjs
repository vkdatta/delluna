export const name="directions_alt-fill";
export const id="dl_ec173dd200da18587024";
export const url=new URL("../icons/maps-places/navigation-compass/directions_alt/directions_alt-fill.svg?v=1d30e22a127683a6041ac043ff375bd3159a43835bb1d5bf90007aaba0983152",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
