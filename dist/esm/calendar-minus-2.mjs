export const name="calendar-minus-2";
export const id="dl_7918a6ad140244e4a3cb";
export const url=new URL("../icons/time/calendar-events/calendar-minus-2/calendar-minus-2.svg?v=a25fc6c77fc4f9cc4cf7df5e0cff1b5ce717590a378e35632fe42dc6b751edfc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
