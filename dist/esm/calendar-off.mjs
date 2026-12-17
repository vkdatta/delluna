export const name="calendar-off";
export const id="dl_81c9016b62f444b0904a";
export const url=new URL("../icons/time/calendar-events/calendar-off/calendar-off.svg?v=ea549b89bbd164ea8381ed3e2a5bf307c86c735401d7c78942d952d4c77f886c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
