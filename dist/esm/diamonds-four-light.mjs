export const name="diamonds-four-light";
export const id="dl_f5d419ce36424027a51a";
export const url=new URL("../icons/symbols/ratings-favorites/diamonds-four/diamonds-four-light.svg?v=5a4f89abd282bb81c1b102db766d79a31b325b61ab53e7574d4d3f2434aec99d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
