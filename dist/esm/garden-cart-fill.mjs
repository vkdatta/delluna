export const name="garden-cart-fill";
export const id="dl_c1b77ac6838b77f77842";
export const url=new URL("../icons/nature/plants-trees/garden-cart/garden-cart-fill.svg?v=24654d57287884528eac11991891735e5c8b5310dab3fc3c250c8a435cd66fb0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
