export const name="vertical-shades";
export const id="dl_824f81b3ce727a621da2";
export const url=new URL("../icons/smart-home/doors-windows-furniture/vertical-shades/vertical-shades.svg?v=b60335de416fadec4ce08ab0647283048a3b5298dcfe8df3f132782a468a3d17",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
