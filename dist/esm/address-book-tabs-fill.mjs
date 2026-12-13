export const name="address-book-tabs-fill";
export const id="dl_a5180af2d61648f19888";
export const url=new URL("../icons/education-work/books-reading/address-book-tabs/address-book-tabs-fill.svg?v=a58556fd87c319a6205a903714a70cb244192fb5e2a687297718a65f18ef0faa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
