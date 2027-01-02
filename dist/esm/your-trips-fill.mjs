export const name="your-trips-fill";
export const id="dl_cf01b963d37cd669e627";
export const url=new URL("../icons/leisure/travel-hospitality/your-trips/your-trips-fill.svg?v=da18dd186b30dcf97436588538ba977db6cf4ab06c375472b57657b10907c109",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
