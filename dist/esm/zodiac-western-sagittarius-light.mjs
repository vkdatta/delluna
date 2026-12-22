export const name="zodiac-western-sagittarius-light";
export const id="dl_28e6239b83704bbf9c5d";
export const url=new URL("../icons/icons/zodiac-western-sagittarius/zodiac-western-sagittarius-light.svg?v=4985ce1a848f6a3f3c8c3af553db6d934a045f637e05c0cb9d816e5c849e6b69",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
