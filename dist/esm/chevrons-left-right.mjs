export const name="chevrons-left-right";
export const id="dl_b2fd1af1176e4b199c6b";
export const url=new URL("../icons/arrows/chevrons-carets/chevrons-left-right/chevrons-left-right.svg?v=df2da87977103da2de05a3725732f2b400dc5b51ed0bc27bcf70b4faaba3670e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
