export const name="explosion-fill";
export const id="dl_c02d0e077d0d51b2aee4";
export const url=new URL("../icons/nature/hazards-disasters/explosion/explosion-fill.svg?v=2d74f5087f1e68060720e279b1ee17d486ec440bb0a3e38e9a9d19bfa4dbfa3f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
