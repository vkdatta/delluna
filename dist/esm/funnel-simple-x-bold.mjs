export const name="funnel-simple-x-bold";
export const id="dl_ed9284f77c93495e86c0";
export const url=new URL("../icons/ui/search-filter-sort/funnel-simple-x/funnel-simple-x-bold.svg?v=84f3fdfcee4ae925d9fb79dc75df4246ce88af356d97dab98c0afeb935985bc1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
