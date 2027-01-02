export const name="zodiac-western-capricorn-thin";
export const id="dl_530ca0bcc0f748a890e8";
export const url=new URL("../icons/icons/zodiac-western-capricorn/zodiac-western-capricorn-thin.svg?v=195c3effbf6fe8833c92eb666b8c9468951d8523d44f619e54c5cff54e0697e3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
