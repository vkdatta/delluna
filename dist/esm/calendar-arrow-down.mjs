export const name="calendar-arrow-down";
export const id="dl_77e8d298e4334c8fb5c4";
export const url=new URL("../icons/time/calendar-events/calendar-arrow-down/calendar-arrow-down.svg?v=76379d4cc141c5a6f58e73d0980fdea9b0df48e1d6e5c90e7c93a73cfa403801",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
