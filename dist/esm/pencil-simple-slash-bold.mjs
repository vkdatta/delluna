export const name="pencil-simple-slash-bold";
export const id="dl_1940dd3a90c94c4d941c";
export const url=new URL("../icons/drawing-design/drawing-tools/pencil-simple-slash/pencil-simple-slash-bold.svg?v=8a3e686ebb909db32d0240e710aa800c99f4329e3c9206c37c7b905c6c53965a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
