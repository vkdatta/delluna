export const name="book-key";
export const id="dl_30bde8b47f814afca5d7";
export const url=new URL("../icons/education-work/books-reading/book-key/book-key.svg?v=6687b117ee4ce5afe04721f9627f29333e08d39ae6bf244f5045169f10b3d3b1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
