export const name="address-book-tabs-bold";
export const id="dl_d5504ba212ae4d01a1dc";
export const url=new URL("../icons/education-work/books-reading/address-book-tabs/address-book-tabs-bold.svg?v=38f3f7db1956d0693cfee9977782c799e92e5cabd2c7ae37061fc54492988eba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
