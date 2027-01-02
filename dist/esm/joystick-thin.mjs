export const name="joystick-thin";
export const id="dl_f244012be1f8411cb2b9";
export const url=new URL("../icons/leisure/games-toys/joystick/joystick-thin.svg?v=937cefac4b4bc071e15fa27ca5929c3ca25ef4c6efc472f893ae71cc961fcad4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
