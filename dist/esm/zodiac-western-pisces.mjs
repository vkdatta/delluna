export const name="zodiac-western-pisces";
export const id="dl_ef15a704c0404ead857a";
export const url=new URL("../icons/icons/zodiac-western-pisces/zodiac-western-pisces.svg?v=00cb022823c6b8120546a2cc2bf8f8d28235353bca7a8bc293b372ad47de2820",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
