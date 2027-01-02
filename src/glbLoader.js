import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const loader = new GLTFLoader();
const cache = new Map();
const pending = new Map();
const failed = new Set();

export function loadGLB(relPath) {
  if (typeof location !== "undefined" && location.protocol === "file:") {
    return Promise.resolve(null);
  }
  if (failed.has(relPath)) return Promise.resolve(null);
  if (cache.has(relPath)) return Promise.resolve(cache.get(relPath).clone(true));
  if (pending.has(relPath)) {
    return pending.get(relPath).then((m) => (m ? m.clone(true) : null));
  }
  const url = "/assets/glb/" + relPath;
  const p = fetch(url)
    .then(async (res) => {
      if (!res.ok) throw new Error("HTTP " + res.status);
      const ct = (res.headers.get("content-type") || "").toLowerCase();
      if (ct.includes("text/html")) throw new Error("SPA fallback HTML");
      const buf = await res.arrayBuffer();
      return await new Promise((resolve, reject) => {
        loader.parse(
          buf,
          url.slice(0, url.lastIndexOf("/") + 1),
          (gltf) => {
            const root = gltf.scene || gltf.scenes?.[0];
            if (root) {
              root.traverse((o) => {
                if (o.isMesh) {
                  o.castShadow = true;
                  o.receiveShadow = true;
                }
              });
              cache.set(relPath, root);
            }
            resolve(root || null);
          },
          (err) => reject(err),
        );
      });
    })
    .catch(() => {
      failed.add(relPath);
      return null;
    })
    .finally(() => {
      pending.delete(relPath);
    });
  pending.set(relPath, p);
  return p.then((m) => (m ? m.clone(true) : null));
}

export function getLoadedCount() {
  return cache.size;
}
