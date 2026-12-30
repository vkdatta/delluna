export const name="list-chevrons-up-down-thin";
export const id="dl_34e9281527834a0bbd5e";
export const url=new URL("../icons/delluna-chevrons-6-weights/list-chevrons-up-down/list-chevrons-up-down-thin.svg?v=50b05dc4808a1338899060b9fecc63b822f5b945c09ea84cccf4db0beb9f5762",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
