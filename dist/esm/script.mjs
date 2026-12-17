export const name="script";
export const id="dl_ff18de02e0757c21bdab";
export const url=new URL("../icons/development/code/script/script.svg?v=a311be47b961c4f37eca5109f723f5e0a35b936704184ba087caa4c8539d9958",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
