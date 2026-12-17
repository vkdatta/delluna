export const name="calendar_apps_script-fill";
export const id="dl_ea5d2b35c7d02c13a778";
export const url=new URL("../icons/time/calendar-events/calendar_apps_script/calendar_apps_script-fill.svg?v=20c527946da8e0af4b39368493d1d1525cf9dcb9656bffa7a3d7d4ddc0f9d244",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
