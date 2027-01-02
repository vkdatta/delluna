export const name="menu-book-fill";
export const id="dl_ab12dd04ac79635a2e22";
export const url=new URL("../icons/education-work/books-reading/menu-book/menu-book-fill.svg?v=e60074fa5832d3b3b12f8123897fef05a260c805d406320e78168f79b9888178",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
