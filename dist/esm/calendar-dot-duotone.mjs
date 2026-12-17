export const name="calendar-dot-duotone";
export const id="dl_7ef728495af24b1e9474";
export const url=new URL("../icons/time/calendar-events/calendar-dot/calendar-dot-duotone.svg?v=b9e43700e812ee62ff991505ddc8573f5368968e604e9c5e0987663077b4c035",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
