export const name="film-slate-fill";
export const id="dl_20a2b39f03dd44599158";
export const url=new URL("../icons/media/video-cinema/film-slate/film-slate-fill.svg?v=43de712a3a2952ed23c6cb2d4d1ff9fb8c91741a20d3b93ad86d7a470d1f0294",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
