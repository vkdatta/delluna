export const name="wand-stars-fill";
export const id="dl_7fafcecf7e163dfa0b83";
export const url=new URL("../icons/leisure/entertainment-celebration/wand-stars/wand-stars-fill.svg?v=ae22077b1cbb1b5bf8815f5aaa2773621f53a38400c1df4d103b0289605709fa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
