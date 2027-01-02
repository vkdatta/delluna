export const name="arrow-elbow-down-right";
export const id="dl_5a552c4580a04508bbdf";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-down-right/arrow-elbow-down-right.svg?v=5af9433e4d310c8f44b9bce574930d3903318b2253997690368875cef35eecfa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
