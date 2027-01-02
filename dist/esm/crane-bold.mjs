export const name="crane-bold";
export const id="dl_26746ecd48bb4381b05d";
export const url=new URL("../icons/transport/cars-road/crane/crane-bold.svg?v=09fdc2a18978da73152feb53bba613a4a92e42077f23170809971a50f6a553ef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
