export const name="crop-square";
export const id="dl_86be300cac64a2ef5646";
export const url=new URL("../icons/media/image-editing/crop-square/crop-square.svg?v=de587bb60c69254d66973034927102fca46184fc1291451bd1d5221d65da868d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
