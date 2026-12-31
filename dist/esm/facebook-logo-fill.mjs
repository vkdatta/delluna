export const name="facebook-logo-fill";
export const id="dl_50682d998a764a2d9e7a";
export const url=new URL("../icons/brands/logos/facebook-logo/facebook-logo-fill.svg?v=4ef00877d0348c4db3eb93d01d36d9b82528ca2d635d0e3a5e51515299cf99f7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
