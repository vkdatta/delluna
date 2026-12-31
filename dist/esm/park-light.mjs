export const name="park-light";
export const id="dl_d7375ba0e2f6450cb4c9";
export const url=new URL("../icons/nature/plants-trees/park/park-light.svg?v=9660f9b0963a0090d379eb2f2bfb8df85d8924ba53aa5f66415913af46009b67",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
