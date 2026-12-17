export const name="book-dashed";
export const id="dl_80bfd42d1a0e4dbb861b";
export const url=new URL("../icons/education-work/books-reading/book-dashed/book-dashed.svg?v=abf8f168771b1e8148acf0acfda80c3306ed08d113f624c30c04da6a11d17108",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
