export const name="kanji-alcohol-fill";
export const id="dl_4a9b8a489dbc5cf3b211";
export const url=new URL("../icons/media/video-cinema/kanji-alcohol/kanji-alcohol-fill.svg?v=619cea4aade125b441c7effe5a0b4051760153ef531a9db138aa80a069f74644",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
