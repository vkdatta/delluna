export const name="caret-circle-up";
export const id="dl_27650a5f1f1640b0a104";
export const url=new URL("../icons/arrows/chevrons-carets/caret-circle-up/caret-circle-up.svg?v=753ba9cea5922089e00bf4c62c18da3ec7ec414238025bed66ff3b8ec1405f2a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
