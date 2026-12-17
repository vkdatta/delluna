export const name="book-heart";
export const id="dl_094b8d1b76ff4218881c";
export const url=new URL("../icons/education-work/books-reading/book-heart/book-heart.svg?v=1cd8216bff366c22b4e6b6b3b4d2a9f01a23aa5cfa1b9544fed1ce326900f45b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
