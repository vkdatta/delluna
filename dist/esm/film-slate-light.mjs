export const name="film-slate-light";
export const id="dl_c591e94a63c540cca290";
export const url=new URL("../icons/media/video-cinema/film-slate/film-slate-light.svg?v=d10e0a13eecbcb8f720a8793d135aca0e65da106750267927c26064161644028",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
