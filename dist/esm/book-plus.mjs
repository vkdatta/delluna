export const name="book-plus";
export const id="dl_64d2e0aa23324a6bb349";
export const url=new URL("../icons/education-work/books-reading/book-plus/book-plus.svg?v=a8b5b0efb41c152d9c2d221678988d604bb1a825800fd47de85ac8962644e18f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
