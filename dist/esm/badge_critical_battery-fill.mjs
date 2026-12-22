export const name="badge_critical_battery-fill";
export const id="dl_67d20b28ed56f73d9702";
export const url=new URL("../icons/people/users-accounts/badge_critical_battery/badge_critical_battery-fill.svg?v=2eed06f97973d1dd90140c029b768d2ea7722c52bc5ba842596d2a92f9229e12",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
