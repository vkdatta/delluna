export const name="stylus-pen";
export const id="dl_ec1b588dfc261e07d7bc";
export const url=new URL("../icons/drawing-design/drawing-tools/stylus-pen/stylus-pen.svg?v=9ce68d70846131c13da42ff77f8740e39699f3c7c964c061ef5d8c626f854384",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
