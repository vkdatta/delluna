export const name="zodiac-western-pisces-fill";
export const id="dl_6ad5b3a9e4ae461f98bf";
export const url=new URL("../icons/icons/zodiac-western-pisces/zodiac-western-pisces-fill.svg?v=7c910f2dbd21245c55b98ab771f9e9c62bc79ee2c4175d92f257a1eab03127c9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
