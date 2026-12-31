import React, { useEffect, useRef, useState } from 'react'

const asset = (file) => import.meta.env.BASE_URL + file
const lines = ['Building full-stack products from idea to release', 'Designing responsive interfaces and reliable APIs']
const stack = [['react', 'React'], ['nodejs', 'Node.js'], ['express', 'Express'], ['mongodb', 'MongoDB']]

export default function Cover() {

  const alpha = useRef(null)
  const [hovered, setHovered] = useState(false)
  useEffect(() => {
    const image = new Image()
    image.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = image.width
      canvas.height = image.height
      const ctx = canvas.getContext('2d')
      ctx.drawImage(image, 0, 0)
      alpha.current = ctx.getImageData(0, 0, image.width, image.height)
    }
    image.src = asset('kunal-blazer.png')
    return () => { image.onload = null }
  }, [])

  function hitsPortrait(event) {
    const image = event.currentTarget.querySelector('image')
    const matrix = image.getScreenCTM()
    if (!alpha.current || !matrix) return false
    const local = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse())
    const { width, height, data } = alpha.current
    const x = Math.floor(local.x / 555 * width)
    const y = Math.floor(local.y / 365 * height)
    return x >= 0 && x < width && y >= 0 && y < height && data[(y * width + x) * 4 + 3] > 96
  }

  function trackReveal(event) {
    setHovered(hitsPortrait(event))
  }
  return <>
    <section className="cover" id="home" aria-label="Kunal Malviya, software development engineer">
      <h1 className="screen-reader">Kunal Malviya — Software Development Engineer</h1>
      <div className="cover-type" aria-hidden="true">
        {lines.map(line => <div className="type-track" key={line}>{Array.from({length: 6}, (_, index) => <span key={index}>{line}</span>)}</div>)}
      </div>
      <div className="cloud-field" aria-hidden="true">
        {[
          ['AWS / Azure', 'await deploy()'],
          ['REST API', 'GET /v1/projects'],
          ['React', '<App />'],
          ['MongoDB', 'db.projects.find()'],
        ].map(([name, code]) => <div className="code-cloud" key={name}>
          <svg viewBox="0 0 200 94" preserveAspectRatio="none">
            <path d="M36 87C-1 87 0 46 29 42C28 18 54 8 72 21C93-5 139 3 147 30C172 20 188 39 184 56C207 72 189 88 170 88Z" />
          </svg>
          <strong>{name}</strong><code>{code}</code>
        </div>)}
      </div>
      <button type="button" className="portrait-switch" aria-label="Preview helmet detail" aria-pressed={hovered}
        onPointerMove={trackReveal} onPointerDown={trackReveal}
        onPointerUp={event => { if (event.pointerType !== 'mouse') setHovered(false) }}
        onPointerCancel={() => setHovered(false)} onPointerLeave={() => setHovered(false)}
        onClick={event => {
          if (event.detail !== 0) return

          setHovered(value => !value)
        }}
        onBlur={() => setHovered(false)}>
        <svg className="signature-portrait blazer-frame" viewBox="94 38 345 327" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
          <image href={asset('kunal-blazer.png')} width="555" height="365" preserveAspectRatio="none" />
        </svg>
        <svg className="signature-portrait tech-frame" viewBox="94 38 345 327" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
          <image href={asset('kunal-helmet.png')} width="555" height="365" preserveAspectRatio="none" />
        </svg>
      </button>
    </section>
    <section className="stack-band shell" aria-labelledby="stack-title">
      <h2 id="stack-title">My core stack</h2>
      <ul>{stack.map(([logo, name]) => <li key={logo}><img src={asset('skills/' + logo + '.svg')} alt="" />{name}</li>)}</ul>
      <div className="profile-strip">
        <span><strong>2xCabs</strong>Current company</span><span><strong>SDE</strong>Current role</span>
        <span><strong>Bengaluru</strong>Based in India</span><a href={asset('Kunal-Malviya-Resume.pdf')} download>Download résumé ↓</a>
      </div>
    </section>
  </>
}
