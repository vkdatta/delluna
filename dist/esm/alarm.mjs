export const name="alarm";
export const id="dl_8477b5ef4f8f4ca5853a";
export const url=new URL("../icons/time/clocks-timers/alarm/alarm.svg?v=71cf350cf81ef6e08377119c14d924f851191d9e828f9107a367d77fdd3f6cc9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
