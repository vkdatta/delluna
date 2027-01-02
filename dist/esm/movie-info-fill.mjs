export const name="movie-info-fill";
export const id="dl_a0f61caa611d59521a1e";
export const url=new URL("../icons/media/video-cinema/movie-info/movie-info-fill.svg?v=c7e721551d81627fd3c7176a0bfd6f586c7efd6289abe33f86a1b3ef7dcb4094",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
