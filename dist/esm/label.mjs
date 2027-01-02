export const name="label";
export const id="dl_86815c1841fa21f983e5";
export const url=new URL("../icons/finance-commerce/shopping-retail/label/label.svg?v=cb6e844b8b341a5d426b3b6a2de03d23b8837a7b04b0fa1097d84c687193d55e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
