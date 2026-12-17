export const name="donut";
export const id="dl_74d684cfd1f042508cfb";
export const url=new URL("../icons/data-charts/charts/donut/donut.svg?v=dd0fe89dba3bcd27e1c2dbea0457fa8e5c00439fb17e1d648023a7493c144a90",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
