export const name="swiss-franc";
export const id="dl_4f47dd52ae0c47d5adf9";
export const url=new URL("../icons/finance-commerce/money-currency/swiss-franc/swiss-franc.svg?v=f42b6cd44a92c09781972e49ce5a9c95fae7c7be0c66bd8bdfa618dc3e2175c4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
