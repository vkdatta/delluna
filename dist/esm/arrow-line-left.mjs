export const name="arrow-line-left";
export const id="dl_8127702795d74ec38bb2";
export const url=new URL("../icons/arrows/straight/arrow-line-left/arrow-line-left.svg?v=6bf9dfd3202beb9a788459dab4e2003d6d06a5edf46ae9ba21bfd3e3c918de1a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
