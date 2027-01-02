export const name="gamepad-down-fill";
export const id="dl_5825d368ec8a77f559a8";
export const url=new URL("../icons/leisure/games-toys/gamepad-down/gamepad-down-fill.svg?v=fa797149f72d090998b48beb8f48ae0cd3349005a44881e3cf15164545474511",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
