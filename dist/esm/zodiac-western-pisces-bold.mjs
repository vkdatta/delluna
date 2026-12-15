export const name="zodiac-western-pisces-bold";
export const id="dl_09b25935b7f04451be3c";
export const url=new URL("../icons/icons/zodiac-western-pisces/zodiac-western-pisces-bold.svg?v=b7f011328fd099abd6cce7e837c2b44f9a12c7535990296662e2983a13d75fd6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
