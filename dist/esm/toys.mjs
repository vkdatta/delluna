export const name="toys";
export const id="dl_b14b8ae3d660092cff32";
export const url=new URL("../icons/leisure/games-toys/toys/toys.svg?v=b2857bb293d4eea27976d3a330536c6a5bdc250d4311b9dc5781d44ff88e3879",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
