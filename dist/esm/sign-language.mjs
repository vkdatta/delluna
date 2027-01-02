export const name="sign-language";
export const id="dl_5b85abfda768e4107aff";
export const url=new URL("../icons/people/accessibility/sign-language/sign-language.svg?v=309a712026ef88eb4334acc4dd8ec62fae7e100f85f54fbbc1bb02211aa38613",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
