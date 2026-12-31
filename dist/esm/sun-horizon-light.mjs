export const name="sun-horizon-light";
export const id="dl_8049331e3a8ba03c5170";
export const url=new URL("../icons/nature/weather/sun-horizon/sun-horizon-light.svg?v=488e1a75f590766ed37314c1b0117d0ea03d151376f74a676870feacb97e42f9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
