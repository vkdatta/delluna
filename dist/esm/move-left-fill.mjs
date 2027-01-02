export const name="move-left-fill";
export const id="dl_db19cfd42c78337e1d5d";
export const url=new URL("../icons/mobile/gestures-sensors/move-left/move-left-fill.svg?v=d83e9899472939310379c7ae0541116b3bdf292e7215f363844a3a19062f0c02",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
