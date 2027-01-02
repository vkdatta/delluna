export const name="responsive-layout";
export const id="dl_4c7a2c12f3b3032aa752";
export const url=new URL("../icons/ui/layout-panels/responsive-layout/responsive-layout.svg?v=6a6ba45effadacfb3dcf52ecc3185201d06dbd40a080ba7f3ef842a87e3d2c54",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
