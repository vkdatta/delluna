export const name="book-duotone";
export const id="dl_7c25a9288669402a8028";
export const url=new URL("../icons/education-work/books-reading/book/book-duotone.svg?v=a3ba16f3365ff8b4f1c17f2ef9f82e6949c1610eda01e0c9aa0e4c5388168e3b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
