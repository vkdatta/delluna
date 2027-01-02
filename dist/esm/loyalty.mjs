export const name="loyalty";
export const id="dl_be6d6cdf63d2646e3d48";
export const url=new URL("../icons/finance-commerce/shopping-retail/loyalty/loyalty.svg?v=fdef2c278d38539de8517deb88e5b616597cc4725f3ba77d8c7173918766ab2f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
