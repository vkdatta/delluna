export const name="hourglass-simple-low-duotone";
export const id="dl_30a831ba84fb4da09ecc";
export const url=new URL("../icons/time/clocks-timers/hourglass-simple-low/hourglass-simple-low-duotone.svg?v=45ce9a725ca7a94d4c40de9b3d831bce566ea569418ffbb46ffd57408a951605",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
