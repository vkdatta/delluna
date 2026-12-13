export const name="number-circle-six";
export const id="dl_d4dc7715914b4a25b192";
export const url=new URL("../icons/math/numbers/number-circle-six/number-circle-six.svg?v=d6673e6054ccdc0cd94a7189275ffeb52444e928584c6ca5b63a1ae062232e62",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
