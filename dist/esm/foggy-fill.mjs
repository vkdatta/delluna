export const name="foggy-fill";
export const id="dl_03b5649f2662e1655eba";
export const url=new URL("../icons/nature/weather/foggy/foggy-fill.svg?v=bca15110b7dfc72a738c5f8fe007fb0acb89aee72999834c5e7e3d38c89de046",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
