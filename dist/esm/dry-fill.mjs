export const name="dry-fill";
export const id="dl_2fdd602330b36e6c94a7";
export const url=new URL("../icons/nature/weather/dry/dry-fill.svg?v=d3415f318258a8381f9db95841da66d2c100894510277ecf6c85ba2d22780d24",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
