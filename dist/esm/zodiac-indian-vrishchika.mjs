export const name="zodiac-indian-vrishchika";
export const id="dl_a46efb7499254525bb9f";
export const url=new URL("../icons/icons/zodiac-indian-vrishchika/zodiac-indian-vrishchika.svg?v=a778beb2a75521eae87ef954b6c94802e6ab0a81202fe1a56dcd46b4e712f9f2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
