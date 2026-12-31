export const name="chevrons-left-right-ellipsis-bold";
export const id="dl_74827617b7c04885bf87";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-left-right-ellipsis/chevrons-left-right-ellipsis-bold.svg?v=5bd8ffab29c6e8eb8b5d9fc37d5b1528614bfd0e02aae4b9f0ac92718a6fbba7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
