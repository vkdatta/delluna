export const name="travel-luggage-and-bags";
export const id="dl_8a3dc590e233e21d050f";
export const url=new URL("../icons/leisure/travel-hospitality/travel-luggage-and-bags/travel-luggage-and-bags.svg?v=a87ce99814a5e27f5fd709f3ccd050417884dcaf797566208cdda1728b67d406",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
