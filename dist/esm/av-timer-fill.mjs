export const name="av-timer-fill";
export const id="dl_568f461dc03fad8b1b9b";
export const url=new URL("../icons/time/clocks-timers/av-timer/av-timer-fill.svg?v=4935cd9296057fc4844356ba65ed099acc52d3ccb6bd48c146b8fe4a766943da",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
