export const name="post";
export const id="dl_4ab3267f919c94ff76f9";
export const url=new URL("../icons/communication/chat-messages/post/post.svg?v=663949fdef8187e8f6c6cccfbc48e953d4493a2827a8293d42ac30cd6d3e7631",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
