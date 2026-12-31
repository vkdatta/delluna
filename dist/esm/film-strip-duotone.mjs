export const name="film-strip-duotone";
export const id="dl_40057271dbaf4084ae5e";
export const url=new URL("../icons/media/video-cinema/film-strip/film-strip-duotone.svg?v=7a1d7c655b08248422cd48d8591b8c916fb9142c7ce35cc5374dd8e88751fc36",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
