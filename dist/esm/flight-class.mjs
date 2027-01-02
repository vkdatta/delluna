export const name="flight-class";
export const id="dl_152215082b35ccadf7dc";
export const url=new URL("../icons/transport/air-sea/flight-class/flight-class.svg?v=37e9163932949067e3b433f15c019df992a08d984acfe25f9c778f5905ef4531",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
