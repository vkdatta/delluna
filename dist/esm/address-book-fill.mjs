export const name="address-book-fill";
export const id="dl_18bf62fd003949968266";
export const url=new URL("../icons/education-work/books-reading/address-book/address-book-fill.svg?v=6bd364522cacf08cdb8eab8db2b8a02e123433da84baca956eadbdcc65e38a00",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
