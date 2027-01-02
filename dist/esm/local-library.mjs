export const name="local-library";
export const id="dl_21097b5b5ceb9da66c2f";
export const url=new URL("../icons/education-work/books-reading/local-library/local-library.svg?v=a8744b836cb4bbaf0a13fe886945def98b42859ea6d16f4d0bc6e3f6f6cb37d4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
