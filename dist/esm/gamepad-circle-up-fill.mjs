export const name="gamepad-circle-up-fill";
export const id="dl_59d36054290a15dd5ba6";
export const url=new URL("../icons/leisure/games-toys/gamepad-circle-up/gamepad-circle-up-fill.svg?v=376e1bae477563e025921d55ab4ec6f7e33abf179490e771acc8fa8b4ca37f59",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
