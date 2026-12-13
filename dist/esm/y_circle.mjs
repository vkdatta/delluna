export const name="y_circle";
export const id="dl_f8c7d2dce4982d7cee12";
export const url=new URL("../icons/shapes/basic-shapes/y_circle/y_circle.svg?v=a7e9d803a331ff61b6d4feae9b4b65fea7ed9e6a950c0193a4bc91d6fd0e8adc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
