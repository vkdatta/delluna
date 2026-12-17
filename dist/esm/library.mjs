export const name="library";
export const id="dl_3fceab05bf5744fba7d8";
export const url=new URL("../icons/education-work/books-reading/library/library.svg?v=743ff3e53e8befc6fed3082813ad7f2670005bf5bcfb73d0b18bccf71d580058",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
