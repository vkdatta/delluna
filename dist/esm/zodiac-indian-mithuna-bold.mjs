export const name="zodiac-indian-mithuna-bold";
export const id="dl_30d6f662fbb44d8ea487";
export const url=new URL("../icons/icons/zodiac-indian-mithuna/zodiac-indian-mithuna-bold.svg?v=c0eaaa3760db7415477dd811ae3f700acf4a950a2741f4fedb42f5c38228f9c5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
