export const name="zodiac-indian-tula";
export const id="dl_4ab57ff2043643c18b0b";
export const url=new URL("../icons/icons/zodiac-indian-tula/zodiac-indian-tula.svg?v=288ca54168078f20dba90efcd6c09de1761ec9b53844f366b38a950f9b641943",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
