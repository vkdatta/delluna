export const name="book-open-check";
export const id="dl_375228d19b804fab990b";
export const url=new URL("../icons/education-work/books-reading/book-open-check/book-open-check.svg?v=59f4ba253f375938fb3253290bd94fe54876e479a7d1924075798f176ceb3d73",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
