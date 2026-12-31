export const name="film";
export const id="dl_be504034fc8642a28af5";
export const url=new URL("../icons/media/video-cinema/film/film.svg?v=36c60f5185c9f6bd0d07607fe8ea1697d16bb1ae0cdabe9b64788f86c002c4cf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
