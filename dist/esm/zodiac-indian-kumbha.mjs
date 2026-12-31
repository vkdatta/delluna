export const name="zodiac-indian-kumbha";
export const id="dl_ab9050fb44c94bf6b961";
export const url=new URL("../icons/icons/zodiac-indian-kumbha/zodiac-indian-kumbha.svg?v=69582da7fb2f79c337f440c21cc680cc0377af0b2908fec9c6dfae04c2fd186e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
