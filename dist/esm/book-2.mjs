export const name="book-2";
export const id="dl_12577203816300959d3a";
export const url=new URL("../icons/education-work/books-reading/book-2/book-2.svg?v=8b85c3d5d045cf9f894ddf8f12c197185856e5d2a77dc93ef78710feeae81c87",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
