export const name="bug-droid-bold";
export const id="dl_a031da7c2ffa426c853e";
export const url=new URL("../icons/nature/animals-insects/bug-droid/bug-droid-bold.svg?v=dd89c8a737653cfce3a11721f4b4febad1990a931e5ccf359ffcc1871e2005cd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
