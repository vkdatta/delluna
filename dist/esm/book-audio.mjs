export const name="book-audio";
export const id="dl_065389fca36a47e98b05";
export const url=new URL("../icons/education-work/books-reading/book-audio/book-audio.svg?v=dc20e1e2869461d38fabf192a3fb2a28ca8450c6221a5f9cd9b38cead991a1ab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
