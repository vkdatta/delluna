export const name="heading-4";
export const id="dl_a2a51c0ba44046bb9cca";
export const url=new URL("../icons/text-editing/headings-fonts/heading-4/heading-4.svg?v=b270a7527ae4c247f903abcaa61bfa86864c6ec71157cad96defc79e96ea45ec",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
