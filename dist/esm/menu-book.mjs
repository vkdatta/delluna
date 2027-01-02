export const name="menu-book";
export const id="dl_453859da39e2af1864af";
export const url=new URL("../icons/education-work/books-reading/menu-book/menu-book.svg?v=41df557e225a89105fa451114d447fe24308b8a580330883ff63f0d40f3a3a2b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
