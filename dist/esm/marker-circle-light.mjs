export const name="marker-circle-light";
export const id="dl_d31072c370da41f6bb31";
export const url=new URL("../icons/maps-places/locations-pins/marker-circle/marker-circle-light.svg?v=a535959e4a827f48fd99025e2a6f5e72dbd5ad852825c124bfb3022cdbbe8e2c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
