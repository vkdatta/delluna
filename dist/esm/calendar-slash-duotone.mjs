export const name="calendar-slash-duotone";
export const id="dl_d69e674f68914f218ae1";
export const url=new URL("../icons/time/calendar-events/calendar-slash/calendar-slash-duotone.svg?v=eb92fe21130f1a6580bc4b08907e896e6084e6e769849e8a09e4365ae3b0776d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
