export const name="eco-fill";
export const id="dl_ae178a8dcce9efeed2cb";
export const url=new URL("../icons/nature/plants-trees/eco/eco-fill.svg?v=74d0cc4464bc9ca127970479ff6d9439a5f2d2ec08628ba40c0abafd65dfc003",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
