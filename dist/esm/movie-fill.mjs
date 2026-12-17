export const name="movie-fill";
export const id="dl_155450afdbf1690bd6f1";
export const url=new URL("../icons/media/video-cinema/movie/movie-fill.svg?v=f170279848262e0786045a6eb906449328b0608f8bea10d51fd846361e966592",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
