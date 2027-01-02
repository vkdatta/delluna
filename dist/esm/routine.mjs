export const name="routine";
export const id="dl_d728ef1b9f8537117fc8";
export const url=new URL("../icons/time/clocks-timers/routine/routine.svg?v=2bbcfa4456c142e5cf5396c76a1994de65039540de60c536c86c6fc9453e8cf8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
