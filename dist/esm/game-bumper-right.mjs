export const name="game-bumper-right";
export const id="dl_406cd83e2e8a45e8b042";
export const url=new URL("../icons/leisure/games-toys/game-bumper-right/game-bumper-right.svg?v=dc1fd8c1dd2b7d9aaf1ff866e1498c4ea6b6dad4776587e7990f0eddb2fcba7f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
