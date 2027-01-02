export const name="gamepad-fill";
export const id="dl_9cefa6523b1b2c9dcc42";
export const url=new URL("../icons/leisure/games-toys/gamepad/gamepad-fill.svg?v=44585ec861e575265feb111d67f53159cb275b36daa949945c40d46b17f636a8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
