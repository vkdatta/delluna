export const name="film-reel-bold";
export const id="dl_8a6afb5db3ba4ccf9022";
export const url=new URL("../icons/media/video-cinema/film-reel/film-reel-bold.svg?v=192ff50e933816b7d80eeb124af2e0962bf534d689e1363fb74689ad99355971",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
