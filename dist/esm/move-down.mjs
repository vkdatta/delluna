export const name="move-down";
export const id="dl_7af7f81bd2fd4d2c4254";
export const url=new URL("../icons/mobile/gestures-sensors/move-down/move-down.svg?v=99eb4727e4d2f56819fde915bf98fae75a82580d925893b1ed6a5bc5e6999395",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
