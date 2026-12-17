export const name="arrow-circle-right-thin";
export const id="dl_12313ae8acc04ff5b531";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-right/arrow-circle-right-thin.svg?v=ad3633a54c849b928891c50115cd1f8df982667388dfdb4c7bcd2b0526c3337b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
