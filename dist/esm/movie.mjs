export const name="movie";
export const id="dl_dffaab8f981bfd95f0ad";
export const url=new URL("../icons/media/video-cinema/movie/movie.svg?v=86304566fb3418b8b8ccae56100da20dc7eeecf382f304cdc2a684adaadbaff7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
