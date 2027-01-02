export const name="menu-book-2-fill";
export const id="dl_c07ad0b2f9ec8e898842";
export const url=new URL("../icons/education-work/books-reading/menu-book-2/menu-book-2-fill.svg?v=5a4825b6d73c4d45bc59f6e9c11634f1d4ec340df0e57da0c73beae21e6d0cf7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
