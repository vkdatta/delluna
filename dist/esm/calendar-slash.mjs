export const name="calendar-slash";
export const id="dl_e3df4fc24bfc4d7ca8fa";
export const url=new URL("../icons/time/calendar-events/calendar-slash/calendar-slash.svg?v=dce03bfade1912490ecbd56127d40c14bb487c962c403987f1f36b14fe56706a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
