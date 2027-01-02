export const name="person-raised-hand";
export const id="dl_73fcef60e65c5066b79d";
export const url=new URL("../icons/people/users-accounts/person-raised-hand/person-raised-hand.svg?v=de6f7ff23773d36660487c7b7808be9f1a7e3fbaf70e8f13ca78031ae8a24e17",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
