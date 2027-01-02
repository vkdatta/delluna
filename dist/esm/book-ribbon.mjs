export const name="book-ribbon";
export const id="dl_bfd524a3d40a7a70b6a8";
export const url=new URL("../icons/education-work/books-reading/book-ribbon/book-ribbon.svg?v=53f36bda287b37fe61d8465b781b06faf4d0b2f8e65c7cc38ddb02efcdd08049",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
