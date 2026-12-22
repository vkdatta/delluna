export const name="game-button-l1";
export const id="dl_3a3a1959797d37c614a8";
export const url=new URL("../icons/leisure/games-toys/game-button-l1/game-button-l1.svg?v=2f7496bb4b7752a2ced211a1ffddaeba33aa6d3f92a659dcdf54df694f7bd641",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
