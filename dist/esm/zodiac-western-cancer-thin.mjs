export const name="zodiac-western-cancer-thin";
export const id="dl_037c19f06b3f4f50bc93";
export const url=new URL("../icons/icons/zodiac-western-cancer/zodiac-western-cancer-thin.svg?v=79fa37a5c81cbdb89d479b52ec6f95ae9c1a8c88d15c7417c6ef957af6f6758e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
