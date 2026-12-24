import { useEffect, useRef } from 'react'
import {
  AmbientLight,
  BoxGeometry,
  DirectionalLight,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from 'three'
import { useTheme } from '../../hooks/ui/useTheme'
import { createTruck } from './createTruck'

const DASH_GAP = 2.2
const SPEED = 5

/** Decorative. Shows nothing when WebGL is unavailable and stays still on request. */
export default function TruckScene() {
  const { palette } = useTheme()
  const container = useRef(null)

  useEffect(() => {
    const element = container.current
    let renderer
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      return undefined
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(element.clientWidth, element.clientHeight)
    element.append(renderer.domElement)

    const scene = new Scene()
    const camera = new PerspectiveCamera(30, element.clientWidth / element.clientHeight, 0.1, 50)
    camera.position.set(6, 3.6, 10)
    camera.lookAt(0, 1.1, 0)
    const sun = new DirectionalLight('#ffffff', 2.4)
    sun.position.set(4, 7, 6)
    scene.add(new AmbientLight('#ffffff', 1.1), sun)

    const { truck, wheels } = createTruck(palette)
    scene.add(truck)
    const dashes = Array.from({ length: 8 }, (_, index) => {
      const dash = new Mesh(
        new BoxGeometry(1.1, 0.02, 0.1),
        new MeshBasicMaterial({ color: palette.accentSoft }),
      )
      dash.position.set((index - 4) * DASH_GAP, 0, 1.5)
      scene.add(dash)
      return dash
    })

    const started = performance.now()
    const draw = (now) => {
      const distance = ((now - started) / 1000) * SPEED
      dashes.forEach((dash, index) => {
        dash.position.x = (index - 4) * DASH_GAP - (distance % DASH_GAP)
      })
      wheels.forEach((wheel) => {
        wheel.rotation.y = distance / 0.38
      })
      truck.position.y = Math.sin(distance * 2) * 0.015
      renderer.render(scene, camera)
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) draw(started)
    else renderer.setAnimationLoop(draw)

    return () => {
      renderer.setAnimationLoop(null)
      scene.traverse((item) => {
        item.geometry?.dispose()
        item.material?.dispose()
      })
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [palette])

  return <div ref={container} className="h-full w-full" aria-hidden="true" />
}
