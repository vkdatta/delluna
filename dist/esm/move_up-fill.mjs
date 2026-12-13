export const name="move_up-fill";
export const id="dl_8cdcac9a987369360c15";
export const url=new URL("../icons/arrows/move-resize/move_up/move_up-fill.svg?v=be1e38d8706f1df12f980a290657c2cc5ac6c647fa88c6e3871e12ca487b6961",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
