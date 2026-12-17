export const name="arrow-fat-right-thin";
export const id="dl_b019fef98d674c0eab2d";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-right/arrow-fat-right-thin.svg?v=bf444da6495a8376cea58e0d2f2cb4130c76dd8ad83bf14aa7118e91db951ea6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
