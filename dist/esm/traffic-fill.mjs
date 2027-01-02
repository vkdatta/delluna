export const name="traffic-fill";
export const id="dl_4c55db9299a9197d40a5";
export const url=new URL("../icons/transport/traffic-roads-fuel/traffic/traffic-fill.svg?v=88699230338adfbe208e5de3b6630c29fe94fa7bdc2fc840274840f57bb81acb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
