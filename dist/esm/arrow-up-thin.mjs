export const name="arrow-up-thin";
export const id="dl_c48ff22a299341b88c3a";
export const url=new URL("../icons/arrows/straight/arrow-up/arrow-up-thin.svg?v=436a388cdd88ccb3b8facdedea582a48117d7cc8c9249a8a617fdd9e954ecc75",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
