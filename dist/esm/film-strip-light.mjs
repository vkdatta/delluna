export const name="film-strip-light";
export const id="dl_490c864776304a40a1b4";
export const url=new URL("../icons/media/video-cinema/film-strip/film-strip-light.svg?v=623246fd4f393c14d15a31c8805c56873d8a13c0a7892df1ef9995571298b258",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
