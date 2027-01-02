export const name="manga-fill";
export const id="dl_87b824d6cb7b7feba551";
export const url=new URL("../icons/education-work/books-reading/manga/manga-fill.svg?v=feb3b1c7573a73c66fccb29bebedfd2afe3166981eed13b1190b67b304cd4cbc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
