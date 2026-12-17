export const name="arrow-square-out-light";
export const id="dl_ae63f64b8b194a51bcab";
export const url=new URL("../icons/arrows/in-circle-square/arrow-square-out/arrow-square-out-light.svg?v=8d689243a98e594e6c9a88f3dc42cfb9fe4b1342a4d936e6dfc6005e589a3769",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
