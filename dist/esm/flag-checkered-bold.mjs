export const name="flag-checkered-bold";
export const id="dl_8543374f1c6242f79ac5";
export const url=new URL("../icons/symbols/flags-signs/flag-checkered/flag-checkered-bold.svg?v=ebb3f503f0f8740eabe32019af6354df34842695b4c68f99af8d83ad47a71d89",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
