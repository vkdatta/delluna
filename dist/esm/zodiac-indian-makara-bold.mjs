export const name="zodiac-indian-makara-bold";
export const id="dl_bc72cb54b9af41fb85a9";
export const url=new URL("../icons/icons/zodiac-indian-makara/zodiac-indian-makara-bold.svg?v=e046728231cfd1555dbc23a5622f63aa7d535678ee9b3cee1ecadca9f03b71d1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
