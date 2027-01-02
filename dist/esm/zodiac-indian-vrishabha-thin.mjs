export const name="zodiac-indian-vrishabha-thin";
export const id="dl_bbdbde5ee9154cb1994f";
export const url=new URL("../icons/icons/zodiac-indian-vrishabha/zodiac-indian-vrishabha-thin.svg?v=a81524b9392cd71840475156b06fa92307ec0588ef96c414f5858e1a6023e57f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
