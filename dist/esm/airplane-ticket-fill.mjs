export const name="airplane-ticket-fill";
export const id="dl_3a790895e106186d21cf";
export const url=new URL("../icons/transport/air-sea/airplane-ticket/airplane-ticket-fill.svg?v=920980cd11ad354351a934fc271bccda10ff15a58959d9e8798b7fb4e37bc3ea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
