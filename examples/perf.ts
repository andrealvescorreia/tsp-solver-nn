// e.g. `npm run perf -- 20`

import { TSPSolverNN } from "../src/TSPSolverNN"
const tspSolver = new TSPSolverNN()

const argv = process.argv
argv.shift()
argv.shift()

const n = Number(argv.shift()) || 24

const randomCoord = () => Math.floor(Math.random() * 10)

// Place some random cities in a 2D space
const randomPoints = Array(n).fill(0).map(() => [randomCoord(), randomCoord()])

// Compute a distance graph, Cartesian metric
const d = randomPoints.map(([xu, yu]) =>
  randomPoints.map(([xv, yv]) =>
    Math.sqrt((xv - xu) ** 2 + (yv - yu) ** 2)
  )
)

console.log(`n = ${n}`)

console.log('\nNN no optimizations')
const start0 = Date.now();
console.log(tspSolver.getCycle(d, { twoOpt: false, threeOpt: false }))
const end0 = Date.now();
console.log(`Time taken: ${end0 - start0}ms`)

console.log('\nNN + 2-opt')
const start1 = Date.now();
console.log(tspSolver.getCycle(d, { twoOpt: true, threeOpt: false }))
const end1 = Date.now();
console.log(`Time taken: ${end1 - start1}ms`)

console.log('\nNN + 3-opt')
const start3 = Date.now();
console.log(tspSolver.getCycle(d, { twoOpt: false, threeOpt: true }))
const end3 = Date.now();
console.log(`Time taken: ${end3 - start3}ms`)

console.log('\nNN + 2-opt + 3-opt')
const start2 = Date.now();
console.log(tspSolver.getCycle(d, { twoOpt: true, threeOpt: true }))
const end2 = Date.now();
console.log(`Time taken: ${end2 - start2}ms`)
