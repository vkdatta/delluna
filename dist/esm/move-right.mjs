export const name="move-right";
export const id="dl_00e262b5fa31bdcde318";
export const url=new URL("../icons/mobile/gestures-sensors/move-right/move-right.svg?v=3e25fcd896014042c26f812ec4793a5216e47d4bb67fc00e02753378057ef460",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
