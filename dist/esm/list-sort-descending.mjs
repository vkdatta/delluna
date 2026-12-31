export const name="list-sort-descending";
export const id="dl_b5462501bbc7482386c9";
export const url=new URL("../icons/text-editing/lists/list-sort-descending/list-sort-descending.svg?v=c99954c4936c90a93787d855d1af2bb064f0019bee99b58084599081ab03501c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
