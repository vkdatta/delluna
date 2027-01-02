export const name="strikethrough-s-fill";
export const id="dl_4772a15e1e6c63b122a0";
export const url=new URL("../icons/text-editing/formatting/strikethrough-s/strikethrough-s-fill.svg?v=99b16907f3ab7cb2bb79bef3d94617662812fc6ec4452d3ea585da1e717540c3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
