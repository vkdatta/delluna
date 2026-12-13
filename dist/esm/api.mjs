export const name="api";
export const id="dl_11a94c0ae256133de818";
export const url=new URL("../icons/development/code/api/api.svg?v=bd08f530b5e6b71603c1b77f08dd45d6cc6390fae951d94c46e4c4f92c2b2b26",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
