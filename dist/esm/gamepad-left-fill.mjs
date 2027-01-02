export const name="gamepad-left-fill";
export const id="dl_4fffc31a067db979cac4";
export const url=new URL("../icons/leisure/games-toys/gamepad-left/gamepad-left-fill.svg?v=8db84184499a029424dc8256490cc5b03227814769debd3007459eef9ab1b40c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
