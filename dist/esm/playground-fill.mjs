export const name="playground-fill";
export const id="dl_594cab683d182ca0ffd2";
export const url=new URL("../icons/leisure/games-toys/playground/playground-fill.svg?v=ea8aa84d672d9f324384619fe983722f0796fe05bc7bdf3560cb640d4bdf0229",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
