export const name="zodiac-western-ophiuchus-fill";
export const id="dl_e1a2e77dc7ba41cebe8f";
export const url=new URL("../icons/icons/zodiac-western-ophiuchus/zodiac-western-ophiuchus-fill.svg?v=bcc4c891cc2cb5340d35e210e6ec7dece94ba00335cfe1556299fa3c917d9aaf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
