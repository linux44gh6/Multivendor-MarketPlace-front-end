"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

function createShoppingBagMesh(bodyHex: number, handleHex: number): THREE.Group {
  const bag = new THREE.Group()

  // Bag body
  const bodyGeo = new THREE.BoxGeometry(0.42, 0.48, 0.22)
  const bodyMat = new THREE.MeshStandardMaterial({
    color: bodyHex,
    emissive: bodyHex,
    emissiveIntensity: 0.22,
    roughness: 0.28,
    metalness: 0.45,
  })
  const body = new THREE.Mesh(bodyGeo, bodyMat)
  bag.add(body)

  // Top trim accent
  const trimGeo = new THREE.BoxGeometry(0.44, 0.06, 0.24)
  const trimMat = new THREE.MeshStandardMaterial({
    color: handleHex,
    emissive: handleHex,
    emissiveIntensity: 0.35,
    roughness: 0.2,
    metalness: 0.65,
  })
  const trim = new THREE.Mesh(trimGeo, trimMat)
  trim.position.y = 0.22
  bag.add(trim)

  // Curved handle
  const handleGeo = new THREE.TorusGeometry(0.12, 0.022, 10, 24, Math.PI)
  const handleMat = new THREE.MeshStandardMaterial({
    color: handleHex,
    emissive: handleHex,
    emissiveIntensity: 0.4,
    metalness: 0.8,
    roughness: 0.15,
  })
  const handle = new THREE.Mesh(handleGeo, handleMat)
  handle.position.y = 0.24
  bag.add(handle)

  return bag
}

function createParcelBoxMesh(boxHex: number, ribbonHex: number): THREE.Group {
  const parcel = new THREE.Group()

  const boxGeo = new THREE.BoxGeometry(0.38, 0.34, 0.38)
  const boxMat = new THREE.MeshStandardMaterial({
    color: boxHex,
    emissive: boxHex,
    emissiveIntensity: 0.18,
    roughness: 0.35,
    metalness: 0.35,
  })
  parcel.add(new THREE.Mesh(boxGeo, boxMat))

  const ribbonMat = new THREE.MeshStandardMaterial({
    color: ribbonHex,
    emissive: ribbonHex,
    emissiveIntensity: 0.45,
    roughness: 0.2,
    metalness: 0.7,
  })

  const ribbon1 = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.36, 0.07), ribbonMat)
  const ribbon2 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.36, 0.4), ribbonMat)
  parcel.add(ribbon1, ribbon2)

  return parcel
}

export default function Marketplace3DCanvas() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" })
    } catch {
      return
    }

    const width = container.clientWidth || 1200
    const height = container.clientHeight || 560
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100)
    camera.position.set(0, 0.2, 8.6)

    // Warm Marketplace Lighting (Cobalt + Gold + Clean White)
    scene.add(new THREE.AmbientLight(0xffffff, 0.75))

    const keyLight = new THREE.PointLight(0x60a5fa, 3.4, 28)
    keyLight.position.set(6, 5, 7)
    scene.add(keyLight)

    const goldLight = new THREE.PointLight(0xfbbf24, 2.8, 26)
    goldLight.position.set(-5, 2, 5)
    scene.add(goldLight)

    const emeraldLight = new THREE.PointLight(0x10b981, 2.2, 24)
    emeraldLight.position.set(2, -5, 4)
    scene.add(emeraldLight)

    // Central Global Marketplace Trade Hub (positioned to frame right-center)
    const hubGroup = new THREE.Group()
    hubGroup.position.set(1.8, -0.1, 0)
    scene.add(hubGroup)

    // 1. Subtle Wireframe Global Delivery Network Sphere
    const globeGeo = new THREE.IcosahedronGeometry(2.15, 2)
    const globeMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    })
    const globe = new THREE.Mesh(globeGeo, globeMat)
    hubGroup.add(globe)

    // 2. Delivery Route Rings (Express Gold + Global Blue)
    const route1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.85, 0.016, 12, 120),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.38 })
    )
    route1.rotation.x = Math.PI / 2.5
    route1.rotation.y = Math.PI / 7
    hubGroup.add(route1)

    const route2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.45, 0.014, 12, 120),
      new THREE.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.34 })
    )
    route2.rotation.x = -Math.PI / 3.1
    route2.rotation.y = -Math.PI / 6
    hubGroup.add(route2)

    // 3. Orbiting 3D Shopping Bags & Delivery Parcels
    const commerceItems: {
      group: THREE.Group
      radius: number
      speed: number
      angle: number
      yBase: number
      spin: number
    }[] = []

    const specs = [
      { kind: "bag", c1: 0x2563eb, c2: 0xfbbf24, radius: 2.75, speed: 0.28, yBase: 0.7 },
      { kind: "parcel", c1: 0xf59e0b, c2: 0xffffff, radius: 3.15, speed: 0.24, yBase: -0.6 },
      { kind: "bag", c1: 0x10b981, c2: 0xfde68a, radius: 3.35, speed: 0.22, yBase: 0.9 },
      { kind: "parcel", c1: 0x4f46e5, c2: 0x38bdf8, radius: 2.65, speed: 0.31, yBase: -0.85 },
      { kind: "bag", c1: 0xf43f5e, c2: 0xfbbf24, radius: 3.55, speed: 0.19, yBase: 0.15 },
      { kind: "parcel", c1: 0x0ea5e9, c2: 0xfbbf24, radius: 2.95, speed: 0.26, yBase: 0.4 },
    ] as const

    specs.forEach((s, idx) => {
      const group =
        s.kind === "bag" ? createShoppingBagMesh(s.c1, s.c2) : createParcelBoxMesh(s.c1, s.c2)
      const angle = (idx / specs.length) * Math.PI * 2
      hubGroup.add(group)
      commerceItems.push({
        group,
        radius: s.radius,
        speed: s.speed,
        angle,
        yBase: s.yBase,
        spin: 0.45 + idx * 0.08,
      })
    })

    // 4. Warm Gold & Blue Commerce Sparkles
    const particleCount = 140
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10
      positions[i * 3 + 2] = (Math.random() - 0.5) * 7 - 1
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    const pMat = new THREE.PointsMaterial({
      color: 0xfde68a,
      size: 0.045,
      transparent: true,
      opacity: 0.55,
    })
    const particles = new THREE.Points(pGeo, pMat)
    scene.add(particles)

    // Smooth Mouse Parallax
    let targetX = 0
    let targetY = 0.2
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
      targetX = nx * 0.42
      targetY = 0.2 - ny * 0.32
    }
    window.addEventListener("pointermove", onPointerMove, { passive: true })

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return
      const w = container.clientWidth
      const h = container.clientHeight
      if (w > 0 && h > 0) {
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        renderer.setSize(w, h)
      }
    })
    resizeObserver.observe(container)

    let animId = 0
    const clock = new THREE.Clock()

    const animate = () => {
      animId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      globe.rotation.y = t * 0.1
      route1.rotation.z = t * 0.15
      route2.rotation.z = -t * 0.12
      particles.rotation.y = t * 0.02

      for (const item of commerceItems) {
        const a = item.angle + t * item.speed
        item.group.position.set(
          Math.cos(a) * item.radius,
          item.yBase + Math.sin(t * 1.1 + item.angle) * 0.24,
          Math.sin(a) * item.radius
        )
        item.group.rotation.y = t * item.spin
        item.group.rotation.z = Math.sin(t * 0.8 + item.angle) * 0.16
      }

      camera.position.x += (targetX - camera.position.x) * 0.04
      camera.position.y += (targetY - camera.position.y) * 0.04
      camera.lookAt(0.7, 0, 0)

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener("pointermove", onPointerMove)
      resizeObserver.disconnect()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden"
    />
  )
}
