export const name="spa-fill";
export const id="dl_a1e4605d3e07d089d3d8";
export const url=new URL("../icons/nature/plants-trees/spa/spa-fill.svg?v=78a3f361f835d776f4268dcfb5c31fbf1bdee44542e2548809e7c402c6a7fb0a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
