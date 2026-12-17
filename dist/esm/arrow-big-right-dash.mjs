export const name="arrow-big-right-dash";
export const id="dl_eae131305fdd4d4e9a23";
export const url=new URL("../icons/arrows/block-arrows/arrow-big-right-dash/arrow-big-right-dash.svg?v=3949f2c10f1bd03d609b464992a2bc0b0db076bdd331707722a4c7b3a1c808d2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
