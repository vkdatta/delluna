export const name="book-thin";
export const id="dl_cf92052e21c84e56b405";
export const url=new URL("../icons/education-work/books-reading/book/book-thin.svg?v=72c56a866b9916baa00c6152d923a52d6d17ee0e9d47c1b925819c55593a299d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
