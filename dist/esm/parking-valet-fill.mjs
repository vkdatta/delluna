export const name="parking-valet-fill";
export const id="dl_5d52109ddda6630ac545";
export const url=new URL("../icons/transport/cars-road/parking-valet/parking-valet-fill.svg?v=e65c62d9da86b29e9ac44af1366194cbd3b0233701e8b14d26f145e83caa57ab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
