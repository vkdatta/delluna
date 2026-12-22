export const name="arrow-fat-lines-right-duotone";
export const id="dl_6fd2cb33e7fa42dca809";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-lines-right/arrow-fat-lines-right-duotone.svg?v=942b5822f5d32f6931308b61954fbaff46dbacd8e977c40d8c423294fd5e69ce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
