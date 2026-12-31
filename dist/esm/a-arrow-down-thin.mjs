export const name="a-arrow-down-thin";
export const id="dl_34a69eb866be480c83c4";
export const url=new URL("../icons/arrows/straight/a-arrow-down/a-arrow-down-thin.svg?v=eb8c687a636cdec961d1d59a80e512ced262b75bc4583f9ad5cc9d7bbd3c16d0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
