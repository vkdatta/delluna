export const name="arrow-elbow-left-down";
export const id="dl_9875aaee11bb4f918f47";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-left-down/arrow-elbow-left-down.svg?v=f9e905ba0ff3316bb1c080e1f2a9617ce02153ad91654967619c5ff0a9a1fb1f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
