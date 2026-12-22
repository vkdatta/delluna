export const name="lamp-fill";
export const id="dl_9e9fa4973e704475b91b";
export const url=new URL("../icons/smart-home/lighting/lamp/lamp-fill.svg?v=f2b15a8f983890393fc0c3221624db3f091a7525e3170eb46feaf24318abdc31",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
