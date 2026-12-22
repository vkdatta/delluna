export const name="game-bumper-left-fill";
export const id="dl_46cdfd4d2ad3348a8cfe";
export const url=new URL("../icons/leisure/games-toys/game-bumper-left/game-bumper-left-fill.svg?v=3346ac63f118032d12576441484335651e92439af256576d40f6a13f60a9e4ef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
