export const name="zodiac-western-aries-thin";
export const id="dl_0ead4f50a3e44474ac9a";
export const url=new URL("../icons/icons/zodiac-western-aries/zodiac-western-aries-thin.svg?v=97de93fa73c9fad1fda99f21e9f27451cb60b84ed81a46abe95d6e3fc4de3db8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
