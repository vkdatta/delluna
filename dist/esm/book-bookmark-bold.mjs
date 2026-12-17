export const name="book-bookmark-bold";
export const id="dl_06fa6dafb9514fab8c7c";
export const url=new URL("../icons/education-work/books-reading/book-bookmark/book-bookmark-bold.svg?v=30a3670594cb1f9bffcb5942bb43d95e293c34d299274368c5cfcb6e2d8a51dc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
