export const name="philippine-peso";
export const id="dl_0cc10c8dd53d45bcbe72";
export const url=new URL("../icons/finance-commerce/money-currency/philippine-peso/philippine-peso.svg?v=bc1f06f48773ac9894d6c8d247968d515ea7654e78a04d7219e8f2f2eda06a5b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
