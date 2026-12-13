export const name="book-up";
export const id="dl_857bf47578634108b7a3";
export const url=new URL("../icons/education-work/books-reading/book-up/book-up.svg?v=c6e2c9e98ea718c7f2216025f354b1b618c6b8c561685c4f506befc664214a92",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
