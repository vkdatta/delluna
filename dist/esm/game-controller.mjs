export const name="game-controller";
export const id="dl_68996279190c443b8060";
export const url=new URL("../icons/leisure/games-toys/game-controller/game-controller.svg?v=e4d7cff86ba6774845d3ef92628fd8ae95d817cc5cc0277306a057f493d6dca3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
