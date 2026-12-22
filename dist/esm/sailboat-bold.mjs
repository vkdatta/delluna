export const name="sailboat-bold";
export const id="dl_89d6ef35093314e0067b";
export const url=new URL("../icons/transport/air-sea/sailboat/sailboat-bold.svg?v=fe2b59fae335952ea1f706d7155c933c9bd972c729b42ed4e625007afb5c2ce5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
