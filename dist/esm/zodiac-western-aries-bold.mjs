export const name="zodiac-western-aries-bold";
export const id="dl_6a4f13cbfa1c449a926b";
export const url=new URL("../icons/icons/zodiac-western-aries/zodiac-western-aries-bold.svg?v=152facd828279e746178a04669e0abe7690882c62c23c247fd261ec824488461",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
