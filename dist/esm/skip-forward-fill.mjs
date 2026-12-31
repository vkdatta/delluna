export const name="skip-forward-fill";
export const id="dl_1bfcdd17d99bd7ab07ec";
export const url=new URL("../icons/media/playback-controls/skip-forward/skip-forward-fill.svg?v=2f13f5cbeab47627d30782e7942001e7f80f7da993df053d3be2b8c6cb737ae2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
