export const name="highlighter";
export const id="dl_7f9d97f3ccf24933a9b6";
export const url=new URL("../icons/text-editing/formatting/highlighter/highlighter.svg?v=618e0d85dfda7432e33adfb39e92188d7f4703ad4894f6e6926e9d85aa4e4f21",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
