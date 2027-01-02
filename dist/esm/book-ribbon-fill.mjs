export const name="book-ribbon-fill";
export const id="dl_d3f0ed9cb7aac50fd46e";
export const url=new URL("../icons/education-work/books-reading/book-ribbon/book-ribbon-fill.svg?v=77ada47f19768b9ba8c67294db40a251d3a27d89033d6679403f53c1eee30958",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
