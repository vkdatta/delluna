export const name="game-button-l";
export const id="dl_ad0ebf96872294d055ce";
export const url=new URL("../icons/leisure/games-toys/game-button-l/game-button-l.svg?v=f9a631d7f8237a00f91ff6d1471a7a13e417f01aa958560cce064de12479fa1e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
