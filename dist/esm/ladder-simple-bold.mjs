export const name="ladder-simple-bold";
export const id="dl_b7eb0afb4dc9473ab7c6";
export const url=new URL("../icons/tools-energy/hand-tools/ladder-simple/ladder-simple-bold.svg?v=ec89afd4539dab753573386b121f4ce0d4be4ae8b45cf472f97dd48549d2e26e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
