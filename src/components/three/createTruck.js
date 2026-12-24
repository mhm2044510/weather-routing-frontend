import { BoxGeometry, CylinderGeometry, Group, Mesh, MeshStandardMaterial } from 'three'

const WHEELS_X = [-2.5, -1.8, 1.0, 2.35]

/** Simple truck made of boxes. Returns the group and its wheels. */
export function createTruck(palette) {
  const truck = new Group()
  const box = (size, position, color) => {
    const mesh = new Mesh(new BoxGeometry(...size), new MeshStandardMaterial({ color }))
    mesh.position.set(...position)
    truck.add(mesh)
  }
  box([4.2, 1.9, 1.5], [-1.1, 1.65, 0], '#e9eff8')
  box([4.2, 0.18, 1.52], [-1.1, 1.1, 0], palette.accent)
  box([5.8, 0.18, 1.1], [-0.2, 0.6, 0], palette.line)
  box([1.1, 1.75, 1.45], [1.75, 1.5, 0], palette.accent)
  box([0.75, 0.85, 1.35], [2.6, 1.05, 0], palette.accent)
  box([0.06, 0.6, 1.25], [2.31, 1.95, 0], '#0a1424')
  box([0.06, 0.18, 1.2], [3.0, 0.95, 0], '#ffe9a8')

  const rubber = new MeshStandardMaterial({ color: '#05080f', roughness: 0.9 })
  const hub = new MeshStandardMaterial({ color: palette.muted })
  const wheels = WHEELS_X.flatMap((x) =>
    [-0.65, 0.65].map((z) => {
      const wheel = new Group()
      const tyre = new Mesh(new CylinderGeometry(0.38, 0.38, 0.28, 24), rubber)
      const bolt = new Mesh(new BoxGeometry(0.4, 0.3, 0.1), hub)
      wheel.add(tyre, bolt)
      wheel.rotation.x = Math.PI / 2
      wheel.position.set(x, 0.38, z)
      truck.add(wheel)
      return wheel
    }),
  )
  return { truck, wheels }
}
