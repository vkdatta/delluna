export const name="3p-fill";
export const id="dl_dc89052ff611652d4f87";
export const url=new URL("../icons/people/users-accounts/3p/3p-fill.svg?v=0a9648333c28216e947ba59ff7e07d23d39064bf2653b5c21d528486041d960b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
