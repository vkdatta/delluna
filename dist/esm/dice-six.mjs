export const name="dice-six";
export const id="dl_4c1ba088b27a49b9abf0";
export const url=new URL("../icons/leisure/games-toys/dice-six/dice-six.svg?v=e0771242ca9e8c12d2096aaea68620af03ac120e7fdaa4e29484dc7fb34d7e9b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
