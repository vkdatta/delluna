export const name="person-simple-swim";
export const id="dl_5380690f1645483183f4";
export const url=new URL("../icons/people/users-accounts/person-simple-swim/person-simple-swim.svg?v=5d973ecb955e38b5e650f29752fc6dc8d94b6c98955025da936eb9fb437db154",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
