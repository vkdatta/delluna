export const name="bottom-drawer-fill";
export const id="dl_865dff20efa72d358a63";
export const url=new URL("../icons/arrows/straight/bottom-drawer/bottom-drawer-fill.svg?v=c8075180b9d61b5f13fd9658f6121b8d639f08a0050adb949dd6ded42773a378",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
