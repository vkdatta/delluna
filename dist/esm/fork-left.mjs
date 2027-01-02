export const name="fork-left";
export const id="dl_468edc049e7faa336263";
export const url=new URL("../icons/development/version-control/fork-left/fork-left.svg?v=731294764206162694610e5d4ca4cdf1277c7348abccf418434cb781c39da932",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
