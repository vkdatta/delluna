export const name="books-duotone";
export const id="dl_2325a31a2dc448149d80";
export const url=new URL("../icons/education-work/books-reading/books/books-duotone.svg?v=7898d95403db718d42cd3e4d8b9785a2c295076d500d4adbc174bd817167a303",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
