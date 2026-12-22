export const name="book_3-fill";
export const id="dl_ff0b927b0a58600abec4";
export const url=new URL("../icons/education-work/books-reading/book_3/book_3-fill.svg?v=4189d8c1c4e2364a4481454ad17ed58b0ba049f2724747957e85cf52efe5550c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
