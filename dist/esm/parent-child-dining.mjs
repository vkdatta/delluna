export const name="parent-child-dining";
export const id="dl_6a4c6b951be098abac82";
export const url=new URL("../icons/people/body-demographics/parent-child-dining/parent-child-dining.svg?v=9c1f41d7bced0ff592df30d0a42d0c9ed0ee5b644f75f780571063ae10ac93c3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
