export const name="unite-square-light";
export const id="dl_ba72aa28ac8961c206a3";
export const url=new URL("../icons/math/functions-calculus/unite-square/unite-square-light.svg?v=aa7b6d83356771dbe46778d360a32c8c51a93452a2188451bef4fe64f1ac8afe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
