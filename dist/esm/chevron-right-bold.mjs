export const name="chevron-right-bold";
export const id="dl_c5bd795e67d849d6abaf";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-right/chevron-right-bold.svg?v=8c7ef0995852c556517ff700b655cc71d9036987e1be2169363a14ddfb8f21d5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
