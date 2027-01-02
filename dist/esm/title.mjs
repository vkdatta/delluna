export const name="title";
export const id="dl_8e82d9fa6f7d3499a8e5";
export const url=new URL("../icons/text-editing/headings-fonts/title/title.svg?v=df66d1a89704918d22fb32c92a23e28130677447f0bde49c53f0f3237cd586ed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
