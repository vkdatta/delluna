export const name="book-2-fill";
export const id="dl_a9ff559a8fdf6065a13a";
export const url=new URL("../icons/education-work/books-reading/book-2/book-2-fill.svg?v=900c24e8e14e2ecb1bf037f0edb91645aacfd8402a4a6ec7686796bee1ffa0f2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
