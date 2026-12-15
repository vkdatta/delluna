export const name="zodiac-indian-karka-bold";
export const id="dl_2a8ac26b84d44d5b9046";
export const url=new URL("../icons/icons/zodiac-indian-karka/zodiac-indian-karka-bold.svg?v=c78b494c1648db9b3d99ac1c0c6a1f7b397bc168654022c4e2854af55f61a5e2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
