export const name="gem";
export const id="dl_305910eccb354f089d79";
export const url=new URL("../icons/leisure/games-toys/gem/gem.svg?v=5623067aa9a538ff7582ea737ac6df62e879cba876d6e322767e68acc6f9bba1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
