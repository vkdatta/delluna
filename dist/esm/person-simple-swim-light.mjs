export const name="person-simple-swim-light";
export const id="dl_ff0df21bb7d5410e9940";
export const url=new URL("../icons/people/users-accounts/person-simple-swim/person-simple-swim-light.svg?v=bab87702cea58a67e0ee7422a7de012f002fb14209dffd388bff1f958207d301",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
