export const name="cloud-slash-light";
export const id="dl_7361c558a9504d2b9adf";
export const url=new URL("../icons/files-storage/cloud/cloud-slash/cloud-slash-light.svg?v=592a97aaf781978ffe6a081bee10d3250fda537166ff25993f98d6f25bc49033",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
