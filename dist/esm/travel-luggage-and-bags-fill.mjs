export const name="travel-luggage-and-bags-fill";
export const id="dl_09b475b301a7478154e1";
export const url=new URL("../icons/leisure/travel-hospitality/travel-luggage-and-bags/travel-luggage-and-bags-fill.svg?v=dfc5160d01909d022a7e85d392edfd3233ce012a47b079500b9a16d5eab453e8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
