export const name="book-search";
export const id="dl_861636defcf9401e81c5";
export const url=new URL("../icons/education-work/books-reading/book-search/book-search.svg?v=9c10397e344203c3d8063d2d7affaed58f1fcde08cc5f9a57fcb7d2953502a9d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
