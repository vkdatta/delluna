export const name="game-controller-duotone";
export const id="dl_6801c79a2061421997f2";
export const url=new URL("../icons/leisure/games-toys/game-controller/game-controller-duotone.svg?v=0ea6d7fd6dc328b3e2e1041b3575639e61a9546082553c0f4ca6101ee8f9f6b3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
