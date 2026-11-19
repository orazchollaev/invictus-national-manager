type Tree = { [key: string]: string | Tree }

/**
 * A language's messages: the screens' and the engine's, merged section by section.
 * A plain spread let the engine's `talk`, `heritage` and `challenge` replace the
 * screens' sections of the same name, so their keys showed raw on screen.
 */
export function mergeMessages(...parts: object[]): Tree {
  const out: Tree = {}
  for (const part of parts) deepInto(out, part as Tree)
  return out
}

function deepInto(target: Tree, source: Tree): Tree {
  for (const [k, v] of Object.entries(source)) {
    const cur = target[k]
    if (typeof v === "object" && typeof cur === "object") deepInto(cur, v)
    else target[k] = typeof v === "object" ? deepInto({}, v) : v
  }
  return target
}
