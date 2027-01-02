export const name="movie-fill";
export const id="dl_155450afdbf1690bd6f1";
export const url=new URL("../icons/media/video-cinema/movie/movie-fill.svg?v=ed189840cbfc065998a979e6b1bd83ae9ba4eb524bdc271500f5dedd17009497",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
