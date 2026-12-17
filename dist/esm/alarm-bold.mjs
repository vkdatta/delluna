export const name="alarm-bold";
export const id="dl_a6f4be65b4744914b6bf";
export const url=new URL("../icons/time/clocks-timers/alarm/alarm-bold.svg?v=f484e1978288e297696d8e3f8a8d917e0ea63d7769d577e56bb8c4293f036a0d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
