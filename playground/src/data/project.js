export const initialFiles = {
  'main.az': `module playground

import std.io

pack Language {
    fin name: String
    fin version: String
}

impl Language {
    func &.greeting(): String {
        return "Hello from \${self.name} \${self.version}!"
    }
}

func main() {
    fin language = Language("Azora", "0.1-dev")
    println(language.greeting())
}`,
  'language_test.az': `module playground.tests

test "language identity" {
    fin name = "Azora"
    assert name == "Azora" panic "language name must be stable"
}`,
}

const key = 'azora-starter-v1'

export function restoreFiles() {
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    if (Object.keys(initialFiles).every(path => typeof saved?.[path] === 'string')) {
      return saved
    }
  } catch {}
  return initialFiles
}

export function saveFiles(files) {
  try { localStorage.setItem(key, JSON.stringify(files)) } catch {}
}
