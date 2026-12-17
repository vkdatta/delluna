export const name="router_off";
export const id="dl_76400778f35e8d0112fb";
export const url=new URL("../icons/mobile/connectivity/router_off/router_off.svg?v=cb18c65da848c02d007f8cdc5684302589e8ed66c294dde1034abf2273ddcbc0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
