export const name="open_with-fill";
export const id="dl_90d30a8cbcbcd7801697";
export const url=new URL("../icons/arrows/expand-collapse/open_with/open_with-fill.svg?v=5341a967f24f83d43473c97787d00aaccf9c2017dacbc5d92dd561881d16d0c5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
