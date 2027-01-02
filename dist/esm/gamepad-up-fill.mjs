export const name="gamepad-up-fill";
export const id="dl_eb9b90e48ccbbb20a6f5";
export const url=new URL("../icons/leisure/games-toys/gamepad-up/gamepad-up-fill.svg?v=efec9c8165963e7bbe82bf139d3e07ce82dfc1def9f1bf4db327ede13b8f99a0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
