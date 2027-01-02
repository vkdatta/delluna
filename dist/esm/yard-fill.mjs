export const name="yard-fill";
export const id="dl_4e2236c052e4620c67d3";
export const url=new URL("../icons/nature/plants-trees/yard/yard-fill.svg?v=8a82b467feb3fa7f2c7ed26d4177808f2d347107dd2dbf4886f6a317d09c23d4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
