export const name="film-strip-bold";
export const id="dl_ae7ae4335bf145769703";
export const url=new URL("../icons/media/video-cinema/film-strip/film-strip-bold.svg?v=75f500a192705172ce51686fc8a9a2f62d22e91987419c3bd91448cec2760e38",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
