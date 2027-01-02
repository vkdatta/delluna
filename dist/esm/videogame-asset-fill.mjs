export const name="videogame-asset-fill";
export const id="dl_f77f718cc7fac9a2ea5a";
export const url=new URL("../icons/leisure/games-toys/videogame-asset/videogame-asset-fill.svg?v=621a54394dedc1d4f8d5f4120dafc1fa822c7e0197a92aa150dc8bb5617180fd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
