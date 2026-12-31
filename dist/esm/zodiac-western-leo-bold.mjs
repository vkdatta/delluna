export const name="zodiac-western-leo-bold";
export const id="dl_0d6a02d4b5924de88b6c";
export const url=new URL("../icons/icons/zodiac-western-leo/zodiac-western-leo-bold.svg?v=6581ae37b71bb8e692cfe34afcaf934a8a25c2906f16782c914fa21e628b9e53",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
