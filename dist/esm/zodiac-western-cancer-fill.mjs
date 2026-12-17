export const name="zodiac-western-cancer-fill";
export const id="dl_7edc978a141e41e994b4";
export const url=new URL("../icons/icons/zodiac-western-cancer/zodiac-western-cancer-fill.svg?v=ca6ebb6aff69f4e7564243ac31ca50031c8e78c0043e73f3b0f436bc89c9e3a7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
