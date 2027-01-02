export const name="ice-skating";
export const id="dl_27358c32d8ce08eb1609";
export const url=new URL("../icons/leisure/sports/ice-skating/ice-skating.svg?v=f54c6cbc35deb7a8d22fffdc98652b6c73c30763ed296a7f9fa8cc30bdd31617",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
