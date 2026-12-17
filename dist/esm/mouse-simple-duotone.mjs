export const name="mouse-simple-duotone";
export const id="dl_c1d20e7532c4444ead52";
export const url=new URL("../icons/devices/computers/mouse-simple/mouse-simple-duotone.svg?v=1a55a6e2e4a5a1026124da91036686d0edbd67eb42aed2e2300d7dd3f2296996",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
