export const name="airline-seat-legroom-reduced-fill";
export const id="dl_b03bf518e5ab56e36841";
export const url=new URL("../icons/icons/airline-seat-legroom-reduced/airline-seat-legroom-reduced-fill.svg?v=8083642fa97f607e03a22d7ae4f757e40c1d21571b8ce67a093ec635d13c8a65",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
