export const name="arrow-elbow-left-down-thin";
export const id="dl_8d9f36c835f04716a2d2";
export const url=new URL("../icons/arrows/straight/arrow-elbow-left-down/arrow-elbow-left-down-thin.svg?v=d7a49dc36f277c8a9b7aa84112d1577c732f28f60a031a98c41f080d548f7315",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
