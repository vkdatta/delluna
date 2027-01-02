export const name="menu-book-2";
export const id="dl_c3df432810387fbc98ea";
export const url=new URL("../icons/education-work/books-reading/menu-book-2/menu-book-2.svg?v=daca73cd741b897b9031a5e9ed0fc439538e8f18fd07240848db5b19389a9203",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
