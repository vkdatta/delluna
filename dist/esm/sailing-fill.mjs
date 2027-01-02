export const name="sailing-fill";
export const id="dl_aab73871cd0e8b7fdb2d";
export const url=new URL("../icons/transport/air-sea/sailing/sailing-fill.svg?v=0559fbbc9cad69f50bc15eff0be200c94e08300ac92bbc14e583ec132b48ed6a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
