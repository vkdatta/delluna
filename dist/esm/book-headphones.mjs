export const name="book-headphones";
export const id="dl_adb4c448163e414d98b1";
export const url=new URL("../icons/education-work/books-reading/book-headphones/book-headphones.svg?v=90cc628ec4a4f2f3a1c3a06aa991d6c4bef05af4ab76e9f28266aaadeb42afa9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
