export const name="turn-left-fill";
export const id="dl_7ae2d5a48cfc3883f272";
export const url=new URL("../icons/arrows/turns-curves/turn-left/turn-left-fill.svg?v=7586f385ede87a8956eded540afec521502c76ebf7a17db26d6f53d25f6395d9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
