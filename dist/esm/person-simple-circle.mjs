export const name="person-simple-circle";
export const id="dl_cb0987f548744efa9f43";
export const url=new URL("../icons/people/users-accounts/person-simple-circle/person-simple-circle.svg?v=86b8d051d29713555f2b01801c38361a605a11e41ef06248065c39f06ae0da05",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
