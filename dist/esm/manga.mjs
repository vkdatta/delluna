export const name="manga";
export const id="dl_bd9764e387e27d48e7e2";
export const url=new URL("../icons/education-work/books-reading/manga/manga.svg?v=fcdaeb85c494bec99c920b156c9af95d3a31d9f2eabb917e5ffa6b68a6783959",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
