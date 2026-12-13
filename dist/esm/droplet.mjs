export const name="droplet";
export const id="dl_32c0283d29b342b8a50c";
export const url=new URL("../icons/nature/weather/droplet/droplet.svg?v=eb7959486523b56722afb81bdb980621d79436bcd52f89e972ed46f523954a1f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
