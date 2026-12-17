export const name="caret-double-right";
export const id="dl_f6957b87bd0c4be69780";
export const url=new URL("../icons/arrows/chevrons-carets/caret-double-right/caret-double-right.svg?v=dfd87c77636b787a76f9fc3882b1ab4858440e6aa5890a4c02852374e8a9c362",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
