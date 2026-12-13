export const name="playlist_add_check_circle-fill";
export const id="dl_a82dfefd84c54ccab055";
export const url=new URL("../icons/media/music-audio/playlist_add_check_circle/playlist_add_check_circle-fill.svg?v=c9ec83d32243806418fc7d868e48102c034b42776f4ea785a14033dd967cc4ef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
