export const name="text-ad-fill";
export const id="dl_a3f36b609c8780bb864b";
export const url=new URL("../icons/text-editing/headings-fonts/text-ad/text-ad-fill.svg?v=bae7ce4c9cc9815afc6eec995d172f5b600d009e56acc5564a0a1bb2e7b33f50",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
