export const name="numpad-duotone";
export const id="dl_60f9c8fd5cb2429a8f0d";
export const url=new URL("../icons/devices/computers/numpad/numpad-duotone.svg?v=16b5dbed9564134b8df112fa4419825fd02f65b983be3cee83c5b5680d741124",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
