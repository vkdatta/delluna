export const name="google-home-devices-fill";
export const id="dl_86305449e4ed28fa3380";
export const url=new URL("../icons/brands/logos/google-home-devices/google-home-devices-fill.svg?v=8cc2846c34b678eddb1d6f89acc43ce530f96346848fef6e582c015131fafeed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
