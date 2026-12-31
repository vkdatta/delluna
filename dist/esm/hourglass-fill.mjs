export const name="hourglass-fill";
export const id="dl_8a21f9d919e142448837";
export const url=new URL("../icons/time/clocks-timers/hourglass/hourglass-fill.svg?v=ad0f3d9f99de1618389ba9c153b4d6b0dab3e619ca2ff0113177aac63f035c32",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
