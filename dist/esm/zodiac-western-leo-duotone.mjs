export const name="zodiac-western-leo-duotone";
export const id="dl_19fb7b9565be4089a293";
export const url=new URL("../icons/icons/zodiac-western-leo/zodiac-western-leo-duotone.svg?v=e244659bffc58fbd733c5e43ae6e4dfe086bd59c49cf1e52826d532d6eed3d90",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
