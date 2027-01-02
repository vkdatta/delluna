export const name="brackets-curly";
export const id="dl_a0a068903b4f45308a7c";
export const url=new URL("../icons/text-editing/formatting/brackets-curly/brackets-curly.svg?v=170562ad2b247d86bf2b5fd727cf3f96681b0cbef92aab49346ec6e235802ca9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
