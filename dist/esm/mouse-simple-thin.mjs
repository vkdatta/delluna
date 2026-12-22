export const name="mouse-simple-thin";
export const id="dl_7ff3f6a0010d4fc0a050";
export const url=new URL("../icons/devices/computers/mouse-simple/mouse-simple-thin.svg?v=afb04f99af0a0aa6588252866c8b76f67178a7316065b1d6571e764fd86e8694",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
