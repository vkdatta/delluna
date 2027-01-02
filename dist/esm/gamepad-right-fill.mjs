export const name="gamepad-right-fill";
export const id="dl_5e1323f7df59759b9205";
export const url=new URL("../icons/leisure/games-toys/gamepad-right/gamepad-right-fill.svg?v=e8c3387f56173aa842eeb31716880753bce22330f820caae0de796b409083cfb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
