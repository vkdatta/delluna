export const name="person_book-fill";
export const id="dl_8c6f22b162014e0884c7";
export const url=new URL("../icons/people/users-accounts/person_book/person_book-fill.svg?v=1b7d2a1a1a393cf4ee55fee9701c57d40a10d8ff630f443c376c8d15fa4b847f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
