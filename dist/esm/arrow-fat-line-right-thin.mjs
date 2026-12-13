export const name="arrow-fat-line-right-thin";
export const id="dl_8fcf369b7b364a6dbf37";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-line-right/arrow-fat-line-right-thin.svg?v=724103761bd530d4c0517bf13549e57ad64d8c5bd23b8373c48c4fa11a542dde",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
