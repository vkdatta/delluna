export const name="explosion";
export const id="dl_c32fedfa3dcefd4a5e90";
export const url=new URL("../icons/nature/hazards-disasters/explosion/explosion.svg?v=8c251f4fa920c90fccdd21065a89373f895e404c4903ed289b122c8045d1a3f0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
