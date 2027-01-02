export const name="game-controller-bold";
export const id="dl_4f46da98846a48a58725";
export const url=new URL("../icons/leisure/games-toys/game-controller/game-controller-bold.svg?v=0e0edfffa8a5154561407ff3069e2f5bc4e8422db13d429923c0a611b2f142d5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
