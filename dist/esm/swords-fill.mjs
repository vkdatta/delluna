export const name="swords-fill";
export const id="dl_7248f27ca6286925c0c3";
export const url=new URL("../icons/leisure/games-toys/swords/swords-fill.svg?v=f08b856aa0f7051cfdbec77e1749f1099d1fa75f3fd56e1fe8505a620682024b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
