export const name="calendar-thin";
export const id="dl_0bdaeb4fd9b4434a96a2";
export const url=new URL("../icons/time/calendar-events/calendar/calendar-thin.svg?v=70b30c3f354a61ef17b84adb54607005656743fda6a0ea9d684a3753ff798c6d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
