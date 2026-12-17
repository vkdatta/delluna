export const name="zodiac-indian-mithuna-light";
export const id="dl_fea3cca4eabb463497a6";
export const url=new URL("../icons/icons/zodiac-indian-mithuna/zodiac-indian-mithuna-light.svg?v=eeea5446f68992fb8147539891522c8e8566458285781fbafdfdb85b31a281a8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
