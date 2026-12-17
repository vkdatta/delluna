export const name="book-minus";
export const id="dl_d2f6d0dd91cf4af8a445";
export const url=new URL("../icons/education-work/books-reading/book-minus/book-minus.svg?v=460dee793b10d97fead58d45d875b91eff647ff794c3d2e7671f991c470986a8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
