export const name="list-heart-thin";
export const id="dl_61006c49da924e9da583";
export const url=new URL("../icons/text-editing/lists/list-heart/list-heart-thin.svg?v=a92a6a78b51a3429c4d01191439d1de6dd2c7e3f205dccd4832448626654d65d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
