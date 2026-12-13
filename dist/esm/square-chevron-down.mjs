export const name="square-chevron-down";
export const id="dl_18fb09c635b34fa7b125";
export const url=new URL("../icons/arrows/chevrons-carets/square-chevron-down/square-chevron-down.svg?v=c46f3e5f6049c71ef891ddbe18f93867a32003f872ebf5447d9a7bbd44aa1358",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
