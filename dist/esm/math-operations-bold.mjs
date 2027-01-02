export const name="math-operations-bold";
export const id="dl_5f4ca9dd2fae4342bda8";
export const url=new URL("../icons/math/functions-calculus/math-operations/math-operations-bold.svg?v=ce09888b59be70634ba05d48931994c7e5fd1d71630ce35a59cb102b95cdfc71",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
