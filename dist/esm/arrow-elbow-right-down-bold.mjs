export const name="arrow-elbow-right-down-bold";
export const id="dl_d6928bd48ef740cfb604";
export const url=new URL("../icons/arrows/straight/arrow-elbow-right-down/arrow-elbow-right-down-bold.svg?v=c2848c5b6f98603431c5582ade8b8aca27a53f93862afca8a4826a3a3bd268e0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
