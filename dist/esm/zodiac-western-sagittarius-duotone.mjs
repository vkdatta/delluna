export const name="zodiac-western-sagittarius-duotone";
export const id="dl_089df50e473445bb85e8";
export const url=new URL("../icons/icons/zodiac-western-sagittarius/zodiac-western-sagittarius-duotone.svg?v=5f50ebbba3ae87e017667a7156c889dfc7b515c90a51fb8b2b487165e41ecf46",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
