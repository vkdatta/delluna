export const name="playlist-bold";
export const id="dl_0ad0a923912940bc8e40";
export const url=new URL("../icons/media/music-audio/playlist/playlist-bold.svg?v=6d5b1f7c76fd329862522b630bccc866969e9aeb4c442a4de7947789689aa7ab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
