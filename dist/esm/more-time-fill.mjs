export const name="more-time-fill";
export const id="dl_aa3e191dd5967b391424";
export const url=new URL("../icons/time/clocks-timers/more-time/more-time-fill.svg?v=1245b543ddc3081b51cb17f4367dbc17d818b675fdb33ad148499ed0d858ac51",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
