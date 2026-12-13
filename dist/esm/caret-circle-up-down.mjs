export const name="caret-circle-up-down";
export const id="dl_81e53020b02b4afd913c";
export const url=new URL("../icons/arrows/chevrons-carets/caret-circle-up-down/caret-circle-up-down.svg?v=85d3e5a6dbd23ee1ce6c8a5b4ea51a31e00bd5535b9e858af983ccdffd7739af",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
