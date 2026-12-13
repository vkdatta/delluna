export const name="zodiac-aries";
export const id="dl_259ed9ec0ccd4c34b614";
export const url=new URL("../icons/symbols/zodiac-astrology/zodiac-aries/zodiac-aries.svg?v=152facd828279e746178a04669e0abe7690882c62c23c247fd261ec824488461",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
