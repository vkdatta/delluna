export const name="stylus-pen";
export const id="dl_ec1b588dfc261e07d7bc";
export const url=new URL("../icons/drawing-design/drawing-tools/stylus-pen/stylus-pen.svg?v=2d7ea149d921a1c8ef64fbe10631d66a8b320a378293649f87b5f00debe23fc3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
