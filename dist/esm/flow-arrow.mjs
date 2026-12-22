export const name="flow-arrow";
export const id="dl_a9eadf45b2b44b5fb33f";
export const url=new URL("../icons/arrows/straight/flow-arrow/flow-arrow.svg?v=4442d669a533e017377effd5182a59de1580c47d647c85ca1a84f435967bc8fb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
