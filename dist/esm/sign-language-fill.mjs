export const name="sign-language-fill";
export const id="dl_e76e8ec7158af2cbe2b5";
export const url=new URL("../icons/people/accessibility/sign-language/sign-language-fill.svg?v=3cabb6e807ea3c5c25da91177c837437bf90f589eba544ba5680b28a07a6b863",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
