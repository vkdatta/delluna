export const name="flower-light";
export const id="dl_56bc355e1bbd4b5aa5be";
export const url=new URL("../icons/nature/plants-trees/flower/flower-light.svg?v=80fdb38bad2da0807c114223f4c062713908d46833d6ccfae9bc186b9cb87cad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
