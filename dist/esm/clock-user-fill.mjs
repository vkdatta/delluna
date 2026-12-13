export const name="clock-user-fill";
export const id="dl_2ff584f4b7804233a02b";
export const url=new URL("../icons/time/clocks-timers/clock-user/clock-user-fill.svg?v=e74e83390b1bb15b5be83a08c5c84db3f6600c04876e26b3c1731d04867be484",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
