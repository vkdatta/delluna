export const name="text-compare";
export const id="dl_c5d37fd494c9cdbf0388";
export const url=new URL("../icons/text-editing/headings-fonts/text-compare/text-compare.svg?v=9caaf041403bb80f8e975c77d6b0e7e9dbc13f61947caf0be7d727c02dc67b92",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
