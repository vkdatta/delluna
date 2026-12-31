export const name="zodiac-western-cancer-bold";
export const id="dl_4aeaf2e2500b47eab242";
export const url=new URL("../icons/icons/zodiac-western-cancer/zodiac-western-cancer-bold.svg?v=95d2960cf3ba5241a72ca489b2fc130d6fc07dfc99c7c07f54be74337c0de9c4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
