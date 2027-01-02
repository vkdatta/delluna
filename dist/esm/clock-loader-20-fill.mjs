export const name="clock-loader-20-fill";
export const id="dl_9ed04206b38c7cb05064";
export const url=new URL("../icons/time/clocks-timers/clock-loader-20/clock-loader-20-fill.svg?v=90c626e460e85aba092ee0302bf76d2dc86253ce3eaa23e388dcfdc65e897178",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
