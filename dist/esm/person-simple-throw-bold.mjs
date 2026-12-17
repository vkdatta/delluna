export const name="person-simple-throw-bold";
export const id="dl_f81d4cfa1b804fabb7e2";
export const url=new URL("../icons/people/users-accounts/person-simple-throw/person-simple-throw-bold.svg?v=7c77a6750cdc44aa4471ad33f0acca0d5b704d246877448a474833091b2d5b56",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
