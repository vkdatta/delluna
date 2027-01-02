export const name="nature-fill";
export const id="dl_6ec0ebcdcbfb313aa739";
export const url=new URL("../icons/nature/plants-trees/nature/nature-fill.svg?v=6ae38692c259a2b25b4a6bf4c8fc309d9e36b2553c175ebf45fe4628ce42c277",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
