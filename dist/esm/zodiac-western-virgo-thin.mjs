export const name="zodiac-western-virgo-thin";
export const id="dl_252fcf8a24594940b43c";
export const url=new URL("../icons/icons/zodiac-western-virgo/zodiac-western-virgo-thin.svg?v=28865745a36a93e9821d89112969f513335d4eac55cd533ea273b359ab2f5db4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
