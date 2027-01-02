export const name="home-improvement-and-tools-fill";
export const id="dl_60ef11e8cd90e8796ba8";
export const url=new URL("../icons/tools-energy/hand-tools/home-improvement-and-tools/home-improvement-and-tools-fill.svg?v=2f0010e6ed965ad7030bad076b9f2a3590e4c43948bdb3ee5b7704181b5aefda",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
