export const name="timelapse-fill";
export const id="dl_a0f672e274d704c3f040";
export const url=new URL("../icons/time/clocks-timers/timelapse/timelapse-fill.svg?v=f8918aec2cfce7dcde703d566dd99af53b0ca25cd2797fe1da75fbe3295eb671",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
