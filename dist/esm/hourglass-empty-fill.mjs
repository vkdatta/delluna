export const name="hourglass-empty-fill";
export const id="dl_bfa7962c929e4cb267a7";
export const url=new URL("../icons/time/clocks-timers/hourglass-empty/hourglass-empty-fill.svg?v=7338a54e8bc0cdc3a2115d45185f3bce52d68952e2995600f436c1374be11dc3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
