export const name="move-right-fill";
export const id="dl_2d0606a3b50fba14c383";
export const url=new URL("../icons/mobile/gestures-sensors/move-right/move-right-fill.svg?v=a204ac651f218d124f912463a1fe59b5fff7fc45a6db49089237e738ef4f7e68",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
