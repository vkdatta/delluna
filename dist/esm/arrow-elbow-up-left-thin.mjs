export const name="arrow-elbow-up-left-thin";
export const id="dl_d1f036782b254ec19333";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-up-left/arrow-elbow-up-left-thin.svg?v=e1b855479bca10068a8c2b448370e25614789d8e4e74a6c076a8107c71dc16bc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
