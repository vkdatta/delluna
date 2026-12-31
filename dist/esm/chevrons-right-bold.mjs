export const name="chevrons-right-bold";
export const id="dl_66a33a89e8f74b35b0a5";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-right/chevrons-right-bold.svg?v=e4769692aea5ceaeee0f5c1d758c7bc58aa423db5780639dbfd93f909897e7be",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
