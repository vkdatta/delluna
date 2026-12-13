export const name="clock-user";
export const id="dl_ecf36f989fe349e6aca5";
export const url=new URL("../icons/time/clocks-timers/clock-user/clock-user.svg?v=3b4fd3f453fd65b54c4482e102733b5d92d48f7c171180dd609b534cd26fc547",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
