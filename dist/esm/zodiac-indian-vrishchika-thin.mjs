export const name="zodiac-indian-vrishchika-thin";
export const id="dl_0ba961e340a2432ea8e0";
export const url=new URL("../icons/icons/zodiac-indian-vrishchika/zodiac-indian-vrishchika-thin.svg?v=e456aefd592049bdfd4b0c3e1cd202442003d5787a706605a395868d955ff472",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
