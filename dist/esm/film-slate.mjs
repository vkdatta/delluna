export const name="film-slate";
export const id="dl_2ef6b07832084c868c66";
export const url=new URL("../icons/media/video-cinema/film-slate/film-slate.svg?v=58b84e6c5a2950cfa0d8cae68c04e65dc32407dde463c3a2c79d265464726e0c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
