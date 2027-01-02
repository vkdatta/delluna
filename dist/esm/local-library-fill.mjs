export const name="local-library-fill";
export const id="dl_02f6079424d2953aed68";
export const url=new URL("../icons/education-work/books-reading/local-library/local-library-fill.svg?v=3c6bfb094a52cf130f452945287525159296268f58a3e38eb0a17a3ff9c1d014",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
