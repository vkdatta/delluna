export const name="hourglass-top";
export const id="dl_1812ff0f4c604fdbe0b6";
export const url=new URL("../icons/time/clocks-timers/hourglass-top/hourglass-top.svg?v=ccdf0d213eb1ebfedaa85b052fe4accde03a64a98c0f44d14a6a140cad8e9dba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
