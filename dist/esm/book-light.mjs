export const name="book-light";
export const id="dl_4bb111efda844a8680cd";
export const url=new URL("../icons/education-work/books-reading/book/book-light.svg?v=8fbdb71273adc417cdf64be31b5ba9aa7fb7660320c1168b756a69b87aa5294c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
