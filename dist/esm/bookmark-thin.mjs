export const name="bookmark-thin";
export const id="dl_30e737dba49c4dff8c49";
export const url=new URL("../icons/symbols/ratings-favorites/bookmark/bookmark-thin.svg?v=17169395178263601bdbeeb0d04e78736ff37f2e84b7531cf5fcf8f4ae52c230",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
