export const name="arrow-elbow-down-right";
export const id="dl_5a552c4580a04508bbdf";
export const url=new URL("../icons/arrows/straight/arrow-elbow-down-right/arrow-elbow-down-right.svg?v=79a6415d7e98d919d4cf438b68537b18bcd3f97bf599c93b8cce9eed8f5c7db4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
