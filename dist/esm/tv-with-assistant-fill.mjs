export const name="tv-with-assistant-fill";
export const id="dl_071a1a56664a87f07b2c";
export const url=new URL("../icons/media/video-cinema/tv-with-assistant/tv-with-assistant-fill.svg?v=a916f7f08361839bf4e4da9727994b1ceb170b12cd7d6c3acea81e77a4e08ace",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
