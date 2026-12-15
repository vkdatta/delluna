export const name="zodiac-western-taurus";
export const id="dl_3be4147e2a084c7a9211";
export const url=new URL("../icons/icons/zodiac-western-taurus/zodiac-western-taurus.svg?v=fc7483196b4372e8003d90732f1f34a0e80c17cbe442275a225f6c27c9340b84",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
