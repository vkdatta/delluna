export const name="club-fill";
export const id="dl_5b16b75605cd43e79749";
export const url=new URL("../icons/leisure/games-toys/club/club-fill.svg?v=37b4884b812ddbfb5ce6879a0011817f81ce5e52a88291297269a418d3ba1ca3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
