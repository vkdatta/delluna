export const name="zodiac-western-sagittarius-thin";
export const id="dl_e2d1ff1fbd794f719910";
export const url=new URL("../icons/icons/zodiac-western-sagittarius/zodiac-western-sagittarius-thin.svg?v=c3930fd4e56f8b382c5159e20f8a159c70be7c932609e324234d2c6f642cefdb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
