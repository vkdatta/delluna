export const name="move-up-fill";
export const id="dl_cf90ed0858e4d6e404df";
export const url=new URL("../icons/mobile/gestures-sensors/move-up/move-up-fill.svg?v=c78774b32a9c014e224e511ccc89729cec60b28794ab3d101001c4dce7b23661",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
