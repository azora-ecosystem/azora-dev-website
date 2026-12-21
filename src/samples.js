import { hello } from './hello.js'

export const samples = {
  player: {
    file: 'player.az',
    source: `module player

pack Player {
    var x: Double
    fin step: Double
}

impl Player {
    func !.move() {
        self.x += self.step
    }
}`,
  },
  hello: { file: 'main.az', source: hello },
  world: {
    file: 'world.az',
    source: `module world

import std.io

func main() {
    fin sea = "Black Sea"
    println("Welcome to the \${sea}!")
}`,
  },
}
