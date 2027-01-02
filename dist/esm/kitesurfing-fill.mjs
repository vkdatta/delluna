export const name="kitesurfing-fill";
export const id="dl_72f494bf50ae575ae1c9";
export const url=new URL("../icons/leisure/sports/kitesurfing/kitesurfing-fill.svg?v=f79294d5dfe0538def509e87ea028ac2d4ad24a6913a0971ab0d0157b39cf573",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
