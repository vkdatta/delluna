export const name="bug-droid-light";
export const id="dl_50e3f8f7245f42d592d9";
export const url=new URL("../icons/nature/animals-insects/bug-droid/bug-droid-light.svg?v=90b37d587a881325b9a0c1dfa4e5fd9e7bd8e87818e291118be66d7f8c61d2da",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
