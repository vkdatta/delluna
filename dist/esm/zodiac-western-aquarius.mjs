export const name="zodiac-western-aquarius";
export const id="dl_8c365caf4dc34a92b568";
export const url=new URL("../icons/icons/zodiac-western-aquarius/zodiac-western-aquarius.svg?v=59c6e870a20a9f1e3ee7329631f69f59403963b96a4eceb0fcf5bcde44471f2d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
