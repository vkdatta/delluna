export const name="clock-10";
export const id="dl_77313ed9a01d40d8b0f9";
export const url=new URL("../icons/time/clocks-timers/clock-10/clock-10.svg?v=3034606b7295b801d38054d6c7c0345c9d3fe3346c8298131df153c53777ac22",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
